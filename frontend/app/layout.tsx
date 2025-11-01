import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Idea Vault',
  description: 'An application to store and manage ideas.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}