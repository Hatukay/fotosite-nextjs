'use client'

import { useState } from 'react'

export default function IletisimPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    })
    const [status, setStatus] = useState<'idle' | 'success'>('idle')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const message = `Merhaba, ben ${formData.name}. ${formData.message}`
        const whatsappUrl = `https://wa.me/905362928320?text=${encodeURIComponent(message)}`
        window.open(whatsappUrl, '_blank')

        setStatus('success')
        setFormData({ name: '', email: '', phone: '', message: '' })
    }

    return (
        <div className="min-h-screen bg-slate-900 pt-20">
            <div className="py-20 relative">
                {/* Animated Background */}
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-96 h-96 bg-red-600/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4">
                    <h1 className="text-5xl md:text-6xl font-black text-center mb-6">
                        <span className="gradient-text">İletişim</span>
                    </h1>
                    <p className="text-center text-gray-400 text-xl mb-16 max-w-2xl mx-auto">
                        Bizimle iletişime geçin, size en iyi hizmeti sunalım
                    </p>

                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* İletişim Bilgileri */}
                        <div className="space-y-6">
                            {/* Main Contact Card */}
                            <div className="glass-dark rounded-2xl p-8 border border-white/10">
                                <h2 className="text-3xl font-bold mb-8 gradient-text">
                                    İletişim Bilgileri
                                </h2>

                                <div className="space-y-6">
                                    {[
                                        {
                                            icon: (
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                </svg>
                                            ),
                                            title: 'Adres',
                                            content: (
                                                <>
                                                    Varlık mh., yarımca sokak no:33<br />
                                                    06170 Yenimahalle/Ankara
                                                </>
                                            ),
                                            gradient: 'from-red-500 to-pink-500'
                                        },
                                        {
                                            icon: (
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                                </svg>
                                            ),
                                            title: 'Telefon',
                                            content: (
                                                <a href="tel:+905362928320" className="text-red-400 hover:text-red-300 font-semibold text-lg">
                                                    +90 536 292 83 20
                                                </a>
                                            ),
                                            gradient: 'from-green-500 to-emerald-500'
                                        },
                                        {
                                            icon: (
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                                </svg>
                                            ),
                                            title: 'Çalışma Saatleri',
                                            content: 'Her Gün: 07:30 - 19:30',
                                            gradient: 'from-blue-500 to-cyan-500'
                                        },
                                        {
                                            icon: (
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            ),
                                            title: 'Google Değerlendirmemiz',
                                            content: (
                                                <>
                                                    <span className="text-amber-500 text-xl">★★★★☆</span> 4.3/5 (112 Yorum)
                                                </>
                                            ),
                                            gradient: 'from-amber-500 to-orange-500'
                                        }
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-start group">
                                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mr-4 group-hover:scale-110 transition-transform flex-shrink-0`}>
                                                {item.icon}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg mb-1 text-white">{item.title}</h3>
                                                <div className="text-gray-400">
                                                    {item.content}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Google Maps */}
                            <div className="glass-dark rounded-2xl overflow-hidden border border-white/10">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.127574936283!2d32.85742277587907!3d39.95990057151584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d347a81975eb0f%3A0x8e5c5f96a87e0b4a!2sVarl%C4%B1k%2C%20Yar%C4%B1mca%20Sk.%20No%3A33%2C%2006170%20Yenimahalle%2FAnkara!5e0!3m2!1str!2str!4v1738599767890!5m2!1str!2str"
                                    width="100%"
                                    height="300"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                ></iframe>
                                <div className="p-4 flex gap-3 bg-slate-800/50">
                                    <a
                                        href="https://maps.app.goo.gl/GTrCXqTkuWPXBTQr5"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 bg-gradient-to-r from-blue-600 to-blue-500 text-white px-4 py-3 rounded-xl hover:scale-105 transition-all text-center font-semibold"
                                    >
                                        🗺️ Yol Tarifi
                                    </a>
                                    <a
                                        href="https://maps.app.goo.gl/GTrCXqTkuWPXBTQr5"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 glass-dark border border-white/20 text-white px-4 py-3 rounded-xl hover:scale-105 transition-all text-center font-semibold"
                                    >
                                        💬 Yorumlar
                                    </a>
                                </div>
                            </div>

                            {/* Sosyal Medya */}
                            <div className="flex gap-4">
                                <a
                                    href="https://www.instagram.com/ajans_fotograff"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 glass-dark border border-white/10 px-6 py-4 rounded-xl hover:scale-105 transition-all text-center font-semibold text-white bg-gradient-to-r from-purple-600/20 to-pink-600/20 hover:from-purple-600/30 hover:to-pink-600/30"
                                >
                                    📷 Instagram
                                </a>
                                <a
                                    href="https://wa.me/905362928320"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 glass-dark border border-white/10 px-6 py-4 rounded-xl hover:scale-105 transition-all text-center font-semibold text-white bg-gradient-to-r from-green-600/20 to-green-500/20 hover:from-green-600/30 hover:to-green-500/30"
                                >
                                    💬 WhatsApp
                                </a>
                            </div>
                        </div>

                        {/* İletişim Formu - Cyberpunk Style */}
                        <div>
                            <div className="glass-dark rounded-2xl p-8 border border-white/10 neon-red">
                                <h2 className="text-3xl font-bold mb-6 gradient-text">Mesaj Gönderin</h2>
                                <p className="mb-8 text-gray-400">
                                    Formu doldurarak WhatsApp üzerinden bize ulaşabilirsiniz
                                </p>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div>
                                        <label htmlFor="name" className="block font-semibold mb-2 text-white">
                                            Ad Soyad *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-white focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                                            placeholder="Adınız Soyadınız"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="block font-semibold mb-2 text-white">
                                            E-posta
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-white focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                                            placeholder="ornek@email.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="block font-semibold mb-2 text-white">
                                            Telefon
                                        </label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-white focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                                            placeholder="0555 555 55 55"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block font-semibold mb-2 text-white">
                                            Mesajınız *
                                        </label>
                                        <textarea
                                            id="message"
                                            required
                                            rows={5}
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-white/10 text-white focus:ring-2 focus:ring-red-500 focus:border-transparent transition resize-none"
                                            placeholder="Mesajınızı buraya yazın..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-red-600 to-amber-600 text-white px-6 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-all duration-300 neon-red flex items-center justify-center gap-2"
                                    >
                                        WhatsApp'tan Gönder
                                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                    </button>

                                    {status === 'success' && (
                                        <div className="glass-dark border border-green-500/50 text-green-400 px-4 py-3 rounded-xl font-semibold text-center neon-amber">
                                            ✓ WhatsApp açıldı! Mesajınızı gönderin.
                                        </div>
                                    )}
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
