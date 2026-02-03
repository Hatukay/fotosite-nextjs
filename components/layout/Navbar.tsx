import Link from 'next/link'
import Image from 'next/image'

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 glass-dark border-b border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2 group">
                        <div className="relative">
                            <Image
                                src="/images/navbar.png"
                                alt="Ajans Fotograf"
                                width={140}
                                height={45}
                                className="h-12 w-auto transition-all duration-300 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-amber-500 opacity-0 group-hover:opacity-20 blur-xl transition-opacity"></div>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-1">
                        {[
                            { href: '/', label: 'Ana Sayfa' },
                            { href: '/hizmetler', label: 'Hizmetler' },
                            { href: '/galeri', label: 'Galeri' },
                            { href: '/hakkimizda', label: 'Hakkımızda' },
                            { href: '/iletisim', label: 'İletişim' },
                        ].map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="px-4 py-2 text-gray-300 hover:text-white font-medium transition-all duration-300 relative group"
                            >
                                {item.label}
                                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-red-500 to-amber-500 group-hover:w-full transition-all duration-300"></span>
                            </Link>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <Link
                        href="tel:+905362928320"
                        className="hidden md:flex items-center gap-2 bg-gradient-to-r from-red-600 via-red-600 to-amber-600 text-white px-6 py-2.5 rounded-full font-semibold neon-red hover:scale-105 transition-all duration-300 animate-pulse-glow"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                        Hemen Ara
                    </Link>
                </div>
            </div>
        </nav>
    )
}
