import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Our Love Story 💕',
  description: 'A vintage photo book of our beautiful journey together',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head />

      <body>{children}</body>
    </html>
  )
}
