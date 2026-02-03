export const metadata = {
    title: 'Hizmetler | Ajans Fotograf',
    description: 'Vesikalık çekim, biyometrik fotoğraf, portre, mezuniyet ve daha fazlası. Profesyonel fotoğrafçılık hizmetlerimiz.',
}

export default function HizmetlerPage() {
    const services = [
        {
            icon: '📸',
            title: 'Vesikalık Çekimi',
            desc: 'Resmi belgeler için hızlı ve kaliteli vesikalık fotoğraf çekimi. Fotoğraflarınız 5-10 dakika içinde özenle hazırlanır ve teslim edilir.',
            features: ['Hızlı teslimat (5-10 dakika)', 'Tüm resmi belgeler için geçerli', 'Profesyonel ekipman'],
            gradient: 'from-blue-600 to-cyan-500'
        },
        {
            icon: '🪪',
            title: 'Biyometrik Çekim',
            desc: 'Ulusal ve uluslararası standartlara uygun biyometrik fotoğraf çekimi. Pasaport, vize ve kimlik başvuruları için.',
            features: ['Şengen Vizesi standartları', 'Amerika Vizesi standartları', 'Türkiye resmi belgeler', '50x60 mm, 35x45 mm, 50x50 mm ölçüleri'],
            gradient: 'from-purple-600 to-pink-500'
        },
        {
            icon: '👨‍👩‍👧‍👦',
            title: 'Portre & Aile Çekimi',
            desc: 'Stüdyoda veya dış mekanda profesyonel portre ve aile fotoğrafları.',
            features: ['Stüdyo veya dış mekan seçenekleri', 'Profesyonel retüş', 'Yüksek çözünürlüklü fotoğraflar'],
            gradient: 'from-pink-600 to-rose-500'
        },
        {
            icon: '🎓',
            title: 'Mezuniyet & Özel Gün',
            desc: 'Mezuniyet, nişan, düğün ve tüm özel günleriniz için unutulmaz fotoğraf çekimi.',
            features: ['Mezuniyet törenleri', 'Nişan ve düğün', 'Doğum günleri', 'Özel etkinlikler'],
            gradient: 'from-amber-600 to-orange-500'
        },
        {
            icon: '🖨️',
            title: 'Fotoğraf Baskı Hizmeti',
            desc: 'Dijital fotoğraflarınızı yüksek kaliteli kağıda baskı hizmeti.',
            features: ['Mat veya parlak kağıt', 'Tüm ölçülerde baskı', 'Kaliteli renkler'],
            gradient: 'from-green-600 to-emerald-500'
        },
        {
            icon: '📄',
            title: 'Fotokopi & Çıktı Hizmeti',
            desc: 'Belgeleriniz için hızlı ve kaliteli fotokopi ile renkli veya siyah-beyaz çıktı hizmeti.',
            features: ['A4, A3 boyutları', 'Renkli/siyah-beyaz', 'Hızlı servis'],
            gradient: 'from-gray-600 to-slate-500'
        },
    ]

    return (
        <div className="min-h-screen bg-slate-900 pt-20">
            <div className="py-20 relative">
                {/* Animated Background */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-float"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl md:text-6xl font-black text-center mb-6">
                        <span className="gradient-text">Hizmetlerimiz</span>
                    </h1>
                    <p className="text-center text-gray-400 text-xl mb-16 max-w-3xl mx-auto">
                        1976'dan beri profesyonel deneyimimizle sunduğumuz fotoğrafçılık hizmetleri
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, i) => (
                            <div key={i} className="group card-hover glass-dark rounded-2xl p-8 border border-white/10 relative overflow-hidden">
                                {/* Glow Effect */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                                <div className={`absolute -inset-1 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}></div>

                                <div className="relative z-10">
                                    <div className="text-7xl mb-6 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                                        {service.icon}
                                    </div>
                                    <h2 className={`text-2xl font-bold mb-4 bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
                                        {service.title}
                                    </h2>
                                    <p className="text-gray-400 mb-6 leading-relaxed">{service.desc}</p>
                                    <ul className="space-y-2">
                                        {service.features.map((feature, j) => (
                                            <li key={j} className="flex items-start text-sm">
                                                <span className="text-green-500 mr-2 flex-shrink-0 mt-0.5">✓</span>
                                                <span className="text-gray-400">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Biyometrik Info Card */}
                    <div className="mt-16 glass-dark border-2 border-amber-500/30 rounded-3xl p-10 text-center neon-amber">
                        <h3 className="text-4xl font-black mb-6 gradient-text flex items-center justify-center gap-3">
                            <span>🪪</span> Biyometrik Fotoğraf Hakkında
                        </h3>
                        <p className="text-lg text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                            Biyometrik fotoğraf, pasaport, vize ve kimlik başvuruları için gerekli olan özel standartlara uygun fotoğraflardır.
                            Her ülkenin farklı gereksinimleri vardır.
                        </p>
                        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                            {[
                                { flag: '🇹🇷', country: 'Türkiye', size: '50 mm x 60 mm', gradient: 'from-red-500 to-red-600' },
                                { flag: '🇪🇺', country: 'Şengen', size: '35 mm x 45 mm', gradient: 'from-blue-500 to-blue-600' },
                                { flag: '🇺🇸', country: 'Amerika', size: '50 mm x 50 mm', gradient: 'from-purple-500 to-purple-600' }
                            ].map((item, i) => (
                                <div key={i} className="glass-dark border border-white/10 rounded-2xl p-6 hover:scale-105 transition-all">
                                    <div className="text-5xl mb-4">{item.flag}</div>
                                    <h4 className={`font-bold text-xl mb-2 bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}>
                                        {item.country}
                                    </h4>
                                    <p className="text-gray-400 font-mono">{item.size}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-16 text-center">
                        <a
                            href="tel:+905362928320"
                            className="inline-flex items-center gap-3 bg-gradient-to-r from-red-600 to-amber-600 text-white px-10 py-5 rounded-full text-xl font-bold neon-red hover:scale-110 transition-all duration-300"
                        >
                            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                            </svg>
                            Hemen Ara: +90 536 292 83 20
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}
