import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://ajansfotograf.com'),

  title: 'Ajans Fotograf - Profesyonel Fotoğrafçı | Ankara Yenimahalle',
  description: '1976\'dan beri Ankara Yenimahalle\'de profesyonel fotoğrafçılık. Vesikalık, biyometrik, pasaport, vize fotoğrafı, portre çekimi. Hızlı teslimat, uygun fiyat.',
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
    url: 'https://ajansfotograf.com',
    siteName: 'Ajans Fotograf',
    title: 'Ajans Fotograf - Profesyonel Fotoğrafçı Ankara',
    description: '1976\'dan beri profesyonel fotoğrafçılık hizmetleri. Vesikalık, biyometrik, portre çekimi.',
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
    description: 'Ankara Yenimahalle\'de 1976\'dan beri profesyonel fotoğrafçılık hizmetleri.',
    images: ['/images/hero/shop-photo.jpg'],
  },
}

// JSON-LD Structured Data for Google
function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://ajansfotograf.com/#organization",
    "name": "Ajans Fotoğraf",
    "image": "https://ajansfotograf.com/images/hero/shop-photo.jpg",
    "description": "Ankara Yenimahalle'de profesyonel fotoğrafçılık, vesikalık, düğün ve dış çekim hizmetleri.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Varlık Mahallesi, Yarımca Sokak No:33",
      "addressLocality": "Yenimahalle",
      "addressRegion": "Ankara",
      "postalCode": "06170",
      "addressCountry": "TR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "39.9599",
      "longitude": "32.8574"
    },
    "url": "https://ajansfotograf.com",
    "telephone": "+905362928320",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "07:30",
        "closes": "19:30"
      }
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  )
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <head>
        <JsonLd />
      </head>
      <body className={inter.className}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
