import type { Metadata } from 'next';
import './globals.css';
import './leadership.css';
export const metadata: Metadata = { title: 'Tryvance Systems — Idea → Build → Deploy', description: 'Custom products powered by AI, graph intelligence and dependable infrastructure.' };
export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
