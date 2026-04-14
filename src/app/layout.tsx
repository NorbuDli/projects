import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'NewsHub - Your Global News Aggregator',
  description: 'Get the latest news from India and around the world. Stay informed with AI-powered summaries.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background">{children}</body>
    </html>
  )
}