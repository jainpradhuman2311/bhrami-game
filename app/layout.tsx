import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ब्राह्मी लिपि खेल - इंटरैक्टिव शिक्षा',
  description: 'इंटरैक्टिव खेलों के माध्यम से प्राचीन ब्राह्मी लिपि के बारे में जानें',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}

