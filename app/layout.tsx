import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono, IBM_Plex_Sans, Roboto } from 'next/font/google'
import { Courier_Prime } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { DevClickToComponent } from '@/components/dev-click-to-component'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });
const _courierPrime = Courier_Prime({ weight: ["400", "700"], subsets: ["latin"] });
const _ibmPlexSans = IBM_Plex_Sans({ weight: ["300", "400", "500", "600"], subsets: ["latin"] });
const _roboto = Roboto({ weight: ["400", "700"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Jieun Jaye Son Portfolio',
  description: 'Portfolio of Jaye Son.',
  keywords: ['Jaye Son', 'portfolio', 'design', 'engineering'],
  authors: [{ name: 'Jaye Son' }],
  openGraph: {
    title: 'Jieun Jaye Son Portfolio',
    description: 'Portfolio of Jaye Son.',
    type: 'website',
    url: 'https://jayeson.com',
    siteName: 'Jaye Son',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jieun Jaye Son Portfolio',
    description: 'Portfolio of Jaye Son.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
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
        <DevClickToComponent />
      </body>
    </html>
  )
}
