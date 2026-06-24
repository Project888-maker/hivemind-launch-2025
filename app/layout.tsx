import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = {
  title: 'Hivemind — Multi-Agent AI Decision Platform',
  description: 'Harness the power of multiple AI agents debating every angle of your most critical decisions.',
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}