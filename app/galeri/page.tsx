'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function GaleriPage() {
    const [lightboxOpen, setLightboxOpen] = useState(false)
    const [currentImage, setCurrentImage] = useState(0)

    const images = [
        { src: '/images/gallery/DSC_0051.JPG', alt: 'Profesyonel portre fotoğraf çekimi örneği - Ajans Fotoğraf' },
        { src: '/images/gallery/DSC_0062 copy.jpg', alt: 'Mezuniyet fotoğrafı çalışması - Ankara' },
        { src: '/images/gallery/IMG_5493 copy.jpg', alt: 'Aile fotoğrafı çekimi örneği - Ajans Fotoğraf' },
        { src: '/images/gallery/IMG_5507 copy.jpg', alt: 'Stüdyo portre çekimi - Yenimahalle' },
        { src: '/images/gallery/IMG_5523.JPG', alt: 'Özel gün fotoğrafı çekimi örneği' },
        { src: '/images/gallery/kaan copy.jpg', alt: 'Erkek portre fotoğrafı - Profesyonel çekim' },
        { src: '/images/gallery/kaan.jpg', alt: 'Profesyonel erkek portresi - Ajans Fotoğraf' },
        { src: '/images/gallery/MEHMET KOYUNCU.jpg', alt: 'Vesikalık fotoğraf çekimi örneği - Ankara' },
        { src: '/images/gallery/WhatsApp Görsel 2025-08-29 saat 14.59.48_07991fb8.jpg', alt: 'Profesyonel fotoğraf çekimi - Ajans Fotoğraf portföyü' },
        { src: '/images/gallery/WhatsApp Görsel 2025-08-29 saat 14.59.48_3028e1cd.jpg', alt: 'Fotoğraf stüdyosunda çekim örneği' },
        { src: '/images/gallery/WhatsApp Görsel 2025-08-29 saat 14.59.48_48295bd8.jpg', alt: 'Ankara fotoğrafçı çalışması - Ajans Fotoğraf' },
        { src: '/images/gallery/WhatsApp Görsel 2025-08-29 saat 14.59.48_901ee219.jpg', alt: 'Ajans Fotoğraf portföy örneği - Yenimahalle' },
        { src: '/images/gallery/WhatsApp Görsel 2025-08-29 saat 14.59.49_3a774776.jpg', alt: 'Fotoğrafçılık hizmeti örneği - Ankara' },
        { src: '/images/gallery/WhatsApp Görsel 2025-08-29 saat 14.59.49_9759fb38.jpg', alt: 'Profesyonel portre çekim örneği' },
        { src: '/images/gallery/WhatsApp Görsel 2025-08-29 saat 14.59.49_d5e1a047.jpg', alt: 'Ankara Yenimahalle fotoğrafçı - Ajans Fotoğraf' },
    ]

    const openLightbox = (index: number) => {
        setCurrentImage(index)
        setLightboxOpen(true)
    }

    const closeLightbox = () => setLightboxOpen(false)
    const nextImage = () => setCurrentImage((currentImage + 1) % images.length)
    const prevImage = () => setCurrentImage(currentImage === 0 ? images.length - 1 : currentImage - 1)

    return (
        <div className="min-h-screen bg-slate-900 pt-20">
            <div className="py-20 relative">
                {/* Animated Background */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl md:text-6xl font-black text-center mb-6">
                        <span className="gradient-text">Fotoğraf Galerisi</span>
                    </h1>
                    <p className="text-center text-gray-400 text-xl mb-16 max-w-2xl mx-auto">
                        Profesyonel fotoğraf çekimlerimizden seçkin örnekler ✨
                    </p>

                    {/* Gallery Grid - Masonry Style */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {images.map((image, index) => (
                            <div
                                key={index}
                                onClick={() => openLightbox(index)}
                                className="relative aspect-square cursor-pointer overflow-hidden rounded-2xl group border border-white/10"
                            >
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="glass-dark rounded-full p-4 neon-red">
                                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                                        </svg>
                                    </div>
                                </div>

                                {/* Image Number Indicator */}
                                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-white">
                                    {index + 1}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Lightbox */}
                    {lightboxOpen && (
                        <div
                            className="fixed inset-0 bg-black/98 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeInUp"
                            onClick={closeLightbox}
                        >
                            <button
                                onClick={closeLightbox}
                                className="absolute top-6 right-6 text-white text-5xl hover:text-red-500 transition-colors z-10 w-14 h-14 flex items-center justify-center rounded-full glass-dark hover:scale-110"
                            >
                                ×
                            </button>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation()
                                    prevImage()
                                }}
                                className="absolute left-6 text-white text-6xl hover:text-amber-400 transition-colors w-14 h-14 flex items-center justify-center rounded-full glass-dark hover:scale-110"
                            >
                                ‹
                            </button>

                            <button
                                onClick={(e) => {
                                    e.stopPropagation()
                                    nextImage()
                                }}
                                className="absolute right-6 text-white text-6xl hover:text-amber-400 transition-colors w-14 h-14 flex items-center justify-center rounded-full glass-dark hover:scale-110"
                            >
                                ›
                            </button>

                            <div className="relative max-w-6xl max-h-[90vh] w-full" onClick={(e) => e.stopPropagation()}>
                                <Image
                                    src={images[currentImage].src}
                                    alt={images[currentImage].alt}
                                    width={1600}
                                    height={1200}
                                    className="object-contain max-h-[90vh] w-full rounded-2xl shadow-2xl neon-red"
                                />
                                <div className="absolute bottom-0 left-0 right-0 glass-dark p-6 rounded-b-2xl border-t border-white/10">
                                    <div className="text-white text-center">
                                        <p className="text-xl font-bold gradient-text">
                                            {currentImage + 1} / {images.length}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
