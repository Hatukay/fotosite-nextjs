import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'İletişim | Ajans Fotoğraf - Ankara Yenimahalle',
    description: 'Ajans Fotoğraf ile iletişime geçin. Varlık Mahallesi, Yarımca Sokak No:33, Yenimahalle/Ankara. Tel: +90 536 292 83 20. Her gün 07:30-19:30 hizmetinizdeyiz.',
    openGraph: {
        title: 'İletişim - Ajans Fotoğraf',
        description: 'Ankara Yenimahalle\'de 48 yıldır hizmetinizdeyiz. Profesyonel fotoğrafçılık için bize ulaşın.',
    },
}

export default function IletisimLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
