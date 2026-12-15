import React from "react"
import type { Metadata } from 'next'
import { Libre_Franklin, Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { DevClickToComponent } from '@/components/dev-click-to-component'
import './globals.css'

const libreFranklin = Libre_Franklin({ weight: ["300", "400", "500", "600", "700"], subsets: ["latin"], variable: "--font-libre-franklin" });
const inter = Inter({ weight: ["300", "400", "500", "600"], subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: 'Jieun Jaye Son - Your Financial Agent',
  description: 'Your own IB Agent. Automate Financial Data without Hallucination.',
  keywords: ['Jaye Son', 'portfolio', 'design', 'engineering'],
  authors: [{ name: 'Jaye Son' }],
  openGraph: {
    title: 'Jieun Jaye Son - Your Financial Agent',
    description: 'Your own IB Agent. Automate Financial Data without Hallucination.',
    type: 'website',
    url: 'https://jaye-son.com',
    images: [{ url: 'https://jaye-son.com/og.jpg' }],
    siteName: 'Jaye Son',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://jaye-son.com/og.jpg'],
    title: 'Jieun Jaye Son - Your Financial Agent',
    description: 'Your own IB Agent. Automate Financial Data without Hallucination.',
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
      <body
        className={`${libreFranklin.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
        style={{ fontFamily: "var(--font-inter), sans-serif" }}
      >
        {children}
        <Analytics />
        <DevClickToComponent />
      </body>
    </html>
  )
}
