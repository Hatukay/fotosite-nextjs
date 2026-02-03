import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Ajans Fotograf - Profesyonel Fotoğrafçı | Ankara Yenimahalle',
  description: '20+ yıl deneyim ile Ankara Yenimahalle\'de profesyonel fotoğrafçılık hizmetleri. Vesikalık, biyometrik fotoğraf, portre çekimi ve daha fazlası.',
  keywords: 'fotoğrafçı ankara, yenimahalle fotoğrafçı, vesikalık fotoğraf, biyometrik fotoğraf, portre çekimi',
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
