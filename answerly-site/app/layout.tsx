
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Answerly – AI Reception & Support',
  description: 'AI‑powered reception, scheduling, and support. Fortune‑500 ready.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
