import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="bg-gradient-to-b from-slate-900 to-black text-white relative overflow-hidden border-t border-white/10">
            {/* Animated Background */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-float"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    {/* İletişim */}
                    <div>
                        <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-red-500 to-amber-500 bg-clip-text text-transparent">
                            İletişim
                        </h3>
                        <div className="space-y-4 text-gray-400">
                            <div className="flex items-start group cursor-pointer hover:text-white transition-colors">
                                <svg className="w-5 h-5 mr-3 mt-1 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                </svg>
                                <div>
                                    <p>Varlık mh., yarımca sokak no:33</p>
                                    <p>06170 Yenimahalle/Ankara</p>
                                </div>
                            </div>

                            <div className="flex items-center group">
                                <svg className="w-5 h-5 mr-3 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                </svg>
                                <a href="tel:+905362928320" className="hover:text-white transition-colors font-medium">
                                    +90 536 292 83 20
                                </a>
                            </div>

                            <div className="flex items-center">
                                <svg className="w-5 h-5 mr-3 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                </svg>
                                <p>07:30 - 19:30 (Her gün)</p>
                            </div>
                        </div>
                    </div>

                    {/* Hızlı Linkler */}
                    <div>
                        <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-red-500 to-amber-500 bg-clip-text text-transparent">
                            Hızlı Linkler
                        </h3>
                        <ul className="space-y-3">
                            {[
                                { href: '/', label: 'Ana Sayfa' },
                                { href: '/hizmetler', label: 'Hizmetler' },
                                { href: '/galeri', label: 'Galeri' },
                                { href: '/hakkimizda', label: 'Hakkımızda' },
                                { href: '/iletisim', label: 'İletişim' },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-gray-400 hover:text-white transition-colors flex items-center group">
                                        <span className="mr-2 text-red-500 group-hover:translate-x-1 transition-transform">→</span>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Sosyal Medya */}
                    <div>
                        <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-red-500 to-amber-500 bg-clip-text text-transparent">
                            Sosyal Medya
                        </h3>
                        <div className="space-y-4">
                            <a
                                href="https://www.instagram.com/ajans_fotograff"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 glass-dark px-6 py-4 rounded-xl hover:scale-105 transition-all duration-300 border border-white/10 group"
                            >
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                </div>
                                <span className="font-semibold">Instagram</span>
                            </a>

                            <a
                                href="https://wa.me/905362928320"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 glass-dark px-6 py-4 rounded-xl hover:scale-105 transition-all duration-300 border border-white/10 group"
                            >
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-600 to-green-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                </div>
                                <span className="font-semibold">WhatsApp</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center">
                    <p className="text-gray-400 text-lg">
                        &copy; {new Date().getFullYear()} <span className="font-bold bg-gradient-to-r from-red-500 to-amber-500 bg-clip-text text-transparent">Ajans Fotograf</span>. Tüm hakları saklıdır.
                    </p>
                    <p className="text-gray-500 text-sm mt-2">
                        ⭐ 20+ yıl deneyimle profesyonel fotoğrafçılık hizmetleri
                    </p>
                </div>
            </div>
        </footer>
    )
}
