import { careers } from '../data/careers.js'
import { company } from '../data/company.js'
import { industries } from '../data/industries.js'
import { leadership } from '../data/leadership.js'
import { services } from '../data/services.js'

/**
 * Synchronous snapshot of verified company profile for immediate SSR/initial render.
 * @returns {Object}
 */
export function getCompanySnapshot() {
  return structuredClone(company)
}

/**
 * Returns verified company profile information.
 * @returns {Promise<Object>}
 */
export async function getCompany() {
  return structuredClone(company)
}

/**
 * Returns all verified services.
 * @returns {Promise<Array<Object>>}
 */
export async function getServices() {
  return structuredClone(services)
}

/**
 * Finds a single service by its URL slug.
 * Returns null when the slug is missing or no match exists.
 * @param {string} slug
 * @returns {Promise<Object|null>}
 */
export async function getServiceBySlug(slug) {
  if (!slug || typeof slug !== 'string') {
    return null
  }
  const match = services.find((item) => item.slug === slug)
  return match ? structuredClone(match) : null
}

/**
 * Returns all verified industries.
 * @returns {Promise<Array<Object>>}
 */
export async function getIndustries() {
  return structuredClone(industries)
}

/**
 * Finds a single industry by its URL slug.
 * Returns null when the slug is missing or no match exists.
 * @param {string} slug
 * @returns {Promise<Object|null>}
 */
export async function getIndustryBySlug(slug) {
  if (!slug || typeof slug !== 'string') {
    return null
  }
  const match = industries.find((item) => item.slug === slug)
  return match ? structuredClone(match) : null
}

/**
 * Returns all verified leadership members.
 * @returns {Promise<Array<Object>>}
 */
export async function getLeadership() {
  return structuredClone(leadership)
}

/**
 * Returns verified careers information and job openings.
 * @returns {Promise<Object>}
 */
export async function getCareers() {
  return structuredClone(careers)
}
