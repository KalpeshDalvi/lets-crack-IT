import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://lets-crack-it-with-kd.vercel.app'),
  title: "Let's Crack IT With KD - Cloud, SRE & DevOps",
  description: 'Real Cloud, SRE & DevOps production lessons from an experienced engineer. Learn production engineering, monitoring, incident response, and more.',
  keywords: ['Cloud', 'SRE', 'DevOps', 'Production Engineering', 'Monitoring', 'Kubernetes', 'AWS', 'GCP'],
  authors: [{ name: 'KD' }],
  icons: {
    icon: [
      { url: '/images/letscrackit_nav_icon.svg', type: 'image/svg+xml' },
      { url: '/images/logo_transparent_cropped.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/logo_transparent_cropped.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/images/logo_transparent_cropped.png',
    shortcut: '/images/letscrackit_nav_icon.svg',
  },
  openGraph: {
    title: "Let's Crack IT With KD",
    description: 'Real Cloud, SRE & DevOps production lessons',
    type: 'website',
    images: [
      {
        url: '/images/realbanner.png',
        width: 1200,
        height: 630,
        alt: "Let's Crack IT With KD - Cloud, SRE & DevOps",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Let's Crack IT With KD",
    description: 'Real Cloud, SRE & DevOps production lessons',
    images: ['/images/realbanner.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-950 text-slate-100 antialiased`}>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow pt-24">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
