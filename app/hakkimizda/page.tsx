export const metadata = {
    title: 'Hakkımızda | Ajans Fotograf',
    description: '20+ yıl deneyim ile Ankara\'da profesyonel fotoğrafçılık hizmeti sunuyoruz.',
}

export default function HakkimizdaPage() {
    return (
        <div className="min-h-screen bg-slate-900 pt-20">
            <div className="py-20 relative">
                {/* Animated Background */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-96 h-96 bg-red-600/10 rounded-full blur-3xl animate-float"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
                </div>

                <div className="relative z-10 max-w-5xl mx-auto px-4">
                    <h1 className="text-5xl md:text-6xl font-black text-center mb-6">
                        <span className="gradient-text">Hakkımızda</span>
                    </h1>
                    <p className="text-center text-gray-400 text-xl mb-16 max-w-2xl mx-auto">
                        20 yılı aşkın deneyimimizle sizin için en özel anları yakalıyoruz
                    </p>

                    <div className="space-y-8">
                        {/* Main Story */}
                        <div className="glass-dark rounded-2xl p-10 border border-white/10">
                            <p className="text-2xl text-gray-300 leading-relaxed mb-6 font-light">
                                <strong className="text-white font-bold bg-gradient-to-r from-red-500 to-amber-500 bg-clip-text text-transparent">Ajans Fotograf</strong> olarak, 20 yılı aşkın süredir Ankara Yenimahalle'de
                                profesyonel fotoğrafçılık hizmetleri sunuyoruz.
                            </p>
                            <p className="text-lg text-gray-400 leading-relaxed">
                                Vesikalık çekimden özel gün fotoğrafçılığına, biyometrik fotoğraflardan aile portrelerine kadar
                                geniş bir yelpazede hizmet vermekteyiz.
                            </p>
                        </div>

                        {/* Mission */}
                        <div className="glass-dark rounded-2xl p-10 border border-white/10">
                            <h2 className="text-3xl font-bold mb-6 gradient-text flex items-center gap-3">
                                <span className="text-4xl">🎯</span> Misyonumuz
                            </h2>
                            <p className="text-lg text-gray-300 leading-relaxed">
                                Her anınızı en güzel şekilde ölümsüzleştirmek ve size kaliteli, hızlı ve
                                profesyonel fotoğrafçılık hizmeti sunmak. Müşteri memnuniyeti bizim için her zaman
                                önceliklidir.
                            </p>
                        </div>

                        {/* Why Us */}
                        <div className="glass-dark rounded-2xl p-10 border border-white/10 neon-red">
                            <h2 className="text-3xl font-bold mb-8 gradient-text flex items-center gap-3">
                                <span className="text-4xl">⭐</span> Neden Biz?
                            </h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                {[
                                    { icon: '🏆', title: '20+ Yıl Deneyim', desc: 'Sektörde uzun yıllara dayanan tecrübemizle kaliteli hizmet' },
                                    { icon: '⚡', title: 'Hızlı Teslimat', desc: 'Vesikalık ve biyometrik fotoğraflarınız 5-10 dakikada hazır' },
                                    { icon: '📷', title: 'Modern Ekipman', desc: 'En son teknoloji fotoğraf makineleri ve aydınlatma sistemi' },
                                    { icon: '💰', title: 'Uygun Fiyat', desc: 'Kaliteden ödün vermeden rekabetçi fiyatlar' },
                                    { icon: '📍', title: 'Merkezi Konum', desc: 'Yenimahalle\'de kolayca ulaşılabilir lokasyon' },
                                    { icon: '😊', title: '500+ Mutlu Müşteri', desc: 'Memnuniyet garantisi ile hizmet' }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800/70 transition-all group cursor-pointer card-hover">
                                        <div className="text-4xl group-hover:scale-125 transition-transform">
                                            {item.icon}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg mb-1 text-white group-hover:text-red-400 transition-colors">
                                                {item.title}
                                            </h3>
                                            <p className="text-gray-400 text-sm">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Services Areas */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="glass-dark rounded-2xl p-8 border border-white/10 bg-gradient-to-br from-red-600/5 to-transparent">
                                <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent flex items-center gap-2">
                                    <span>📸</span> Resmi Fotoğraflar
                                </h3>
                                <ul className="space-y-3 text-gray-300">
                                    {['Vesikalık fotoğraf', 'Biyometrik fotoğraf', 'Pasaport fotoğrafı', 'Ehliyet fotoğrafı'].map((item, i) => (
                                        <li key={i} className="flex items-center gap-2">
                                            <span className="text-red-500">●</span> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="glass-dark rounded-2xl p-8 border border-white/10 bg-gradient-to-br from-amber-600/5 to-transparent">
                                <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent flex items-center gap-2">
                                    <span>🎉</span> Özel Çekimler
                                </h3>
                                <ul className="space-y-3 text-gray-300">
                                    {['Portre fotoğrafçılığı', 'Aile fotoğrafları', 'Mezuniyet çekimleri', 'Düğün ve nişan'].map((item, i) => (
                                        <li key={i} className="flex items-center gap-2">
                                            <span className="text-amber-500">●</span> {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* CTA Card */}
                        <div className="glass-dark rounded-2xl p-10 border border-white/10 text-center neon-amber">
                            <h3 className="text-3xl font-bold mb-6 gradient-text">
                                Bize Ulaşın!
                            </h3>
                            <p className="text-lg mb-8 text-gray-300">
                                Tüm sorularınız için bizimle iletişime geçebilirsiniz. Her gün 07:30 - 19:30 saatleri
                                arasında hizmetinizdeyiz.
                            </p>
                            <div className="flex flex-wrap gap-4 justify-center">
                                <a
                                    href="tel:+905362928320"
                                    className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-500 text-white px-8 py-4 rounded-full hover:scale-110 transition-all font-bold text-lg neon-red"
                                >
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                    </svg>
                                    Telefon et
                                </a>
                                <a
                                    href="https://wa.me/905362928320"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-green-500 text-white px-8 py-4 rounded-full hover:scale-110 transition-all font-bold text-lg"
                                >
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                    WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
