import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Ajans Fotograf - Profesyonel Fotoğrafçı | Ankara Yenimahalle',
  description: '20+ yıl deneyimle Ankara Yenimahalle\'de profesyonel fotoğrafçılık. Vesikalık, biyometrik, pasaport, vize fotoğrafı, portre çekimi. Hızlı teslimat, uygun fiyat.',
  keywords: 'fotoğrafçı ankara, yenimahalle fotoğrafçı, vesikalık fotoğraf ankara, biyometrik fotoğraf, pasaport fotoğrafı, vize fotoğrafı, portre çekimi ankara, ajans fotograf',
  authors: [{ name: 'Ajans Fotograf' }],
  creator: 'Ajans Fotograf',
  publisher: 'Ajans Fotograf',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://fotosite-nextjs-sec.vercel.app/', // BURAYA VERCEL URL'İNİZİ YAZIN
    siteName: 'Ajans Fotograf',
    title: 'Ajans Fotograf - Profesyonel Fotoğrafçı Ankara',
    description: '20+ yıl deneyimle profesyonel fotoğrafçılık hizmetleri. Vesikalık, biyometrik, portre çekimi.',
    images: [
      {
        url: '/images/hero/shop-photo.jpg',
        width: 1200,
        height: 630,
        alt: 'Ajans Fotograf - Profesyonel Fotoğrafçı',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ajans Fotograf - Profesyonel Fotoğrafçı',
    description: 'Ankara Yenimahalle\'de 20+ yıl deneyimle profesyonel fotoğrafçılık hizmetleri.',
    images: ['/images/hero/shop-photo.jpg'],
  },
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
