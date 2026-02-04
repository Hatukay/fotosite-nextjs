import { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Fotoğraf Galerisi | Düğün, Nişan ve Vesikalık Örnekleri - Ajans Fotoğraf',
    description: 'Ankara Yenimahalle stüdyomuzda çekilen profesyonel fotoğraf örnekleri. Portre, aile, mezuniyet ve vesikalık fotoğraf çalışmalarımızı inceleyin.',
    openGraph: {
        title: 'Fotoğraf Galerisi - Ajans Fotoğraf',
        description: 'Profesyonel fotoğraf çekimlerimizden seçkin örnekler',
        images: ['/images/gallery/DSC_0051.JPG'],
    },
}

export default function GaleriLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <>{children}</>
}
