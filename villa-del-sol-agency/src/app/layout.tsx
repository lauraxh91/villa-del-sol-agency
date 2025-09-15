import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Villa del Sol - Gastronomic Experiences',
  description: 'Food is also part of the journey. Experience unforgettable moments through our cuisine: from romantic dinners under the stars to personalized cooking classes featuring local flavors.',
  keywords: 'villa del sol, gastronomic experiences, romantic dinners, cooking classes, seafood, máncora, peru',
  authors: [{ name: 'Villa del Sol' }],
  openGraph: {
    title: 'Villa del Sol - Gastronomic Experiences',
    description: 'Food is also part of the journey. Experience unforgettable moments through our cuisine in Máncora, Perú.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Villa del Sol - Gastronomic Experiences',
    description: 'Food is also part of the journey. Experience unforgettable moments through our cuisine in Máncora, Perú.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}