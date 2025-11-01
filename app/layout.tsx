import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Books Wagon',
  description: 'Discover and buy books: New Arrivals, Bestsellers, Trending, and more.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: 'https://ik.imagekit.io/kherwalbazaar/New%20LogoDF.jpg?updatedAt=1761990520053' },
    ],
    shortcut: [
      { url: 'https://ik.imagekit.io/kherwalbazaar/New%20LogoDF.jpg?updatedAt=1761990520053' },
    ],
  },
  openGraph: {
    title: 'Books Wagon',
    description: 'Discover and buy books: New Arrivals, Bestsellers, Trending, and more.',
    siteName: 'Books Wagon',
    images: [
      {
        url: 'https://ik.imagekit.io/kherwalbazaar/New%20LogoDF.jpg?updatedAt=1761990520053',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Books Wagon',
    description: 'Discover and buy books: New Arrivals, Bestsellers, Trending, and more.',
    images: ['https://ik.imagekit.io/kherwalbazaar/New%20LogoDF.jpg?updatedAt=1761990520053'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
