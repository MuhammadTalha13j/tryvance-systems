import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import fsp from 'node:fs/promises'
import net from 'node:net'
import path from 'node:path'

const PREVIEW_PORT = 4179
const PREVIEW_URL = `http://127.0.0.1:${PREVIEW_PORT}`
const REPORTS_DIR = path.resolve(process.cwd(), 'lighthouse-reports')
const AUDIT_TIMEOUT_MS = 90_000
const GLOBAL_TIMEOUT_MS = 900_000

const DEFAULT_PAGES = [
  '/',
  '/about',
  '/services',
  '/services/custom-software-development',
  '/industries',
  '/industries/healthcare',
  '/careers',
  '/contact',
]

function detectChromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    process.env.LOCALAPPDATA
      ? path.join(process.env.LOCALAPPDATA, 'Google', 'Chrome', 'Application', 'chrome.exe')
      : null,
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  ].filter(Boolean)

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate
    }
  }
  throw new Error(
    'Chrome executable not found. Set CHROME_PATH environment variable to a valid Chrome binary.',
  )
}

function slugifyRoute(routePath) {
  if (routePath === '/') return 'home'
  return routePath.replace(/^\//, '').replace(/\//g, '_')
}

function checkPortAvailable(port) {
  return new Promise((resolve, reject) => {
    const tester = net
      .createServer()
      .once('error', (err) => {
        reject(new Error(`Port ${port} is not available: ${err.message}`))
      })
      .once('listening', () => {
        tester.close(() => resolve())
      })
      .listen(port, '127.0.0.1')
  })
}

async function waitForServer(url, timeoutMs = 20_000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {
      // keep polling
    }
    await new Promise((r) => setTimeout(r, 300))
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`)
}

function terminateProcess(child) {
  if (!child || child.killed || !child.pid) return
  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], {
      stdio: 'ignore',
    })
  } else {
    try {
      child.kill('SIGTERM')
    } catch {
      // ignore
    }
  }
}

function runLighthouseCli(lighthouseCli, chromePath, url, formFactor, outPath) {
  return new Promise((resolve, reject) => {
    const args = [
      lighthouseCli,
      url,
      '--output=json',
      `--output-path=${outPath}`,
      '--only-categories=performance,accessibility,best-practices,seo',
      '--chrome-flags=--headless=new --disable-gpu',
      '--quiet',
    ]

    if (formFactor === 'desktop') {
      args.push('--preset=desktop')
    }

    const child = spawn(process.execPath, args, {
      cwd: process.cwd(),
      env: { ...process.env, CHROME_PATH: chromePath },
      stdio: ['ignore', 'pipe', 'pipe'],
    })

    let stderr = ''
    let timedOut = false

    const timer = setTimeout(() => {
      timedOut = true
      terminateProcess(child)
      reject(new Error(`Lighthouse audit timed out after ${AUDIT_TIMEOUT_MS}ms for ${url} (${formFactor})`))
    }, AUDIT_TIMEOUT_MS)

    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString()
    })

    child.on('error', (err) => {
      clearTimeout(timer)
      reject(err)
    })

    child.on('close', (code) => {
      clearTimeout(timer)
      if (timedOut) return
      if (code === 0) {
        resolve()
      } else {
        reject(new Error(`Lighthouse exited with code ${code}: ${stderr.slice(0, 400)}`))
      }
    })
  })
}

function parseSelectedRoutes() {
  const arg = process.argv.find((a) => a.startsWith('--routes='))
  if (!arg) return DEFAULT_PAGES
  const raw = arg.slice('--routes='.length).trim()
  if (!raw) return DEFAULT_PAGES
  return raw.split(',').map((s) => s.trim()).filter(Boolean)
}

async function main() {
  const chromePath = detectChromePath()
  const viteBin = path.resolve(process.cwd(), 'node_modules', 'vite', 'bin', 'vite.js')
  const lighthouseCli = path.resolve(process.cwd(), 'node_modules', 'lighthouse', 'cli', 'index.js')

  if (!fs.existsSync(viteBin)) throw new Error(`Missing local vite binary: ${viteBin}`)
  if (!fs.existsSync(lighthouseCli)) throw new Error(`Missing local lighthouse CLI: ${lighthouseCli}`)

  await checkPortAvailable(PREVIEW_PORT)
  await fsp.mkdir(REPORTS_DIR, { recursive: true })

  const pages = parseSelectedRoutes()
  const server = spawn(
    process.execPath,
    [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(PREVIEW_PORT), '--strictPort'],
    {
      cwd: process.cwd(),
      stdio: 'ignore',
    },
  )

  const cleanup = () => terminateProcess(server)
  process.on('SIGINT', () => {
    cleanup()
    process.exit(130)
  })
  process.on('SIGTERM', () => {
    cleanup()
    process.exit(143)
  })

  const globalTimer = setTimeout(() => {
    console.error(`Global Lighthouse timeout (${GLOBAL_TIMEOUT_MS}ms) reached.`)
    cleanup()
    process.exit(1)
  }, GLOBAL_TIMEOUT_MS)

  const summary = []

  try {
    await waitForServer(PREVIEW_URL)

    // Pre-flight route check
    for (const routePath of pages) {
      const res = await fetch(`${PREVIEW_URL}${routePath}`)
      if (!res.ok) {
        throw new Error(`Pre-flight route check failed for ${routePath}: HTTP ${res.status}`)
      }
    }

    for (let i = 0; i < pages.length; i += 1) {
      const routePath = pages[i]
      const pageResults = {}

      for (const formFactor of ['mobile', 'desktop']) {
        const outPath = path.join(REPORTS_DIR, `${slugifyRoute(routePath)}.${formFactor}.json`)
        const fullUrl = `${PREVIEW_URL}${routePath}`
        try {
          await runLighthouseCli(lighthouseCli, chromePath, fullUrl, formFactor, outPath)
          const raw = await fsp.readFile(outPath, 'utf8')
          const report = JSON.parse(raw)
          const cats = report.categories || {}
          const audits = report.audits || {}

          const entry = {
            route: routePath,
            formFactor,
            status: 'PASS',
            performance: Math.round((cats.performance?.score || 0) * 100),
            accessibility: Math.round((cats.accessibility?.score || 0) * 100),
            bestPractices: Math.round((cats['best-practices']?.score || 0) * 100),
            seo: Math.round((cats.seo?.score || 0) * 100),
            fcp: audits['first-contentful-paint']?.displayValue || 'N/A',
            lcp: audits['largest-contentful-paint']?.displayValue || 'N/A',
            tbt: audits['total-blocking-time']?.displayValue || 'N/A',
            cls: audits['cumulative-layout-shift']?.displayValue || 'N/A',
            speedIndex: audits['speed-index']?.displayValue || 'N/A',
          }
          summary.push(entry)
          pageResults[formFactor] = `P=${entry.performance} A=${entry.accessibility} BP=${entry.bestPractices} SEO=${entry.seo}`
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err)
          summary.push({
            route: routePath,
            formFactor,
            status: 'FAILED',
            error: message,
          })
          pageResults[formFactor] = `FAILED (${message.slice(0, 80)})`
        }
      }

      console.log(`[${i + 1}/${pages.length}] ${routePath} -> mobile: ${pageResults.mobile} | desktop: ${pageResults.desktop}`)
    }

    await fsp.writeFile(path.join(REPORTS_DIR, 'summary.json'), JSON.stringify(summary, null, 2))
    console.table(summary)
  } finally {
    clearTimeout(globalTimer)
    cleanup()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
