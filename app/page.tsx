import Image from 'next/image'
import Link from 'next/link'

export default function HomePage() {
  const services = [
    {
      icon: '📸',
      title: 'Vesikalık Çekimi',
      desc: 'Resmi belgeler için profesyonel çekim. 5-10 dakikada hazır!',
      gradient: 'from-blue-600 to-cyan-500'
    },
    {
      icon: '🪪',
      title: 'Biyometrik Fotoğraf',
      desc: 'Uluslararası standartlarda pasaport ve vize fotoğrafları.',
      gradient: 'from-purple-600 to-pink-500'
    },
    {
      icon: '👨‍👩‍👧‍👦',
      title: 'Portre & Aile',
      desc: 'Stüdyo veya dış mekanda unutulmaz aile fotoğrafları.',
      gradient: 'from-pink-600 to-rose-500'
    },
    {
      icon: '🎓',
      title: 'Mezuniyet & Özel Gün',
      desc: 'Hayatınızın özel anlarını ölümsüzleştirin.',
      gradient: 'from-amber-600 to-orange-500'
    },
    {
      icon: '🖨️',
      title: 'Profesyonel Baskı',
      desc: 'Yüksek kaliteli kağıda fotoğraf baskı hizmeti.',
      gradient: 'from-green-600 to-emerald-500'
    },
    {
      icon: '📄',
      title: 'Fotokopi & Çıktı',
      desc: 'Hızlı ve kaliteli belge kopyalama hizmeti.',
      gradient: 'from-gray-600 to-slate-500'
    },
  ]

  const stats = [
    { value: '500+', label: 'Mutlu Müşteri', icon: '😊', color: 'from-blue-500 to-cyan-500' },
    { value: '1976', label: 'Yılından Beri', icon: '⭐', color: 'from-amber-500 to-orange-500' },
    { value: '1000+', label: 'Tamamlanan Proje', icon: '📸', color: 'from-purple-500 to-pink-500' },
  ]

  return (
    <>
      {/* Hero Section - Futuristic Dark */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <Image
          src="/images/hero/shop-photo.jpg"
          alt="Ajans Fotograf"
          fill
          priority
          className="object-cover opacity-20"
        />

        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-red-600/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="animate-fadeInUp">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-gradient-to-r from-red-600 to-amber-600 text-white text-sm font-bold rounded-full neon-red">
                ⭐ 1976'DAN BERİ HİZMETİNİZDEYİZ
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
              <span className="gradient-text">Ajans</span>
              <br />
              <span className="text-white">FOTOGRAF</span>
            </h1>

            <p className="text-2xl md:text-3xl mb-4 text-gray-300 font-semibold">
              Profesyonel Fotoğrafçılık Hizmetleri
            </p>

            <p className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto">
              Anılarınızı sanat eserine dönüştürüyoruz. Her kare, bir hikaye. ✨
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/hizmetler"
                className="group bg-gradient-to-r from-red-600 to-amber-600 text-white px-10 py-5 rounded-full text-lg font-bold neon-red hover:scale-110 transition-all duration-300 flex items-center gap-2"
              >
                Hizmetlerimizi Keşfet
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/galeri"
                className="glass-dark text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-white/10 transition-all duration-300"
              >
                Galeriyi İncele
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Stats - Neon Cards */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="group card-hover glass-dark rounded-3xl p-8 text-center border border-white/10">
                <div className={`text-7xl mb-4 inline-block p-4 rounded-full bg-gradient-to-br ${stat.color} bg-opacity-20`}>
                  {stat.icon}
                </div>
                <div className={`text-6xl font-black mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <div className="text-gray-300 text-lg font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About - Dark Elegant */}
      <section className="py-20 bg-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-black mb-6">
            <span className="gradient-text">Hakkımızda</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-amber-600 mx-auto mb-10"></div>
          <p className="text-2xl text-gray-300 leading-relaxed mb-6 font-light">
            <strong className="text-white font-bold">1976'dan beri profesyonel deneyimimizle</strong>, sizin için en özel anları yakalıyoruz.
          </p>
          <p className="text-lg text-gray-400 leading-relaxed">
            Modern ekipmanlarımız ve yaratıcı vizyonumuzla, her projeye özel yaklaşım sergiliyoruz.
          </p>
        </div>
      </section>

      {/* Services - Cyberpunk Cards */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-black text-center mb-6">
            <span className="gradient-text">Hizmetlerimiz</span>
          </h2>
          <p className="text-center text-gray-400 text-lg mb-16 max-w-2xl mx-auto">
            Profesyonel fotoğrafçılık hizmetlerimizle her anınızı özel kılıyoruz
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <div
                key={i}
                className="group card-hover glass-dark rounded-2xl p-8 border border-white/10 relative overflow-hidden"
              >
                {/* Glow Effect on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                <div className={`absolute -inset-1 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}></div>

                <div className="relative z-10">
                  <div className="text-7xl mb-6 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
                    {service.icon}
                  </div>
                  <h3 className={`text-2xl font-bold mb-4 bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
                    {service.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link
              href="/hizmetler"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-red-600 to-amber-600 text-white px-10 py-5 rounded-full text-lg font-bold neon-red hover:scale-110 transition-all duration-300"
            >
              Tüm Hizmetleri Gör
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Showcase */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-black mb-6">
            <span className="gradient-text">Çalışmalarımız</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12">
            Profesyonel fotoğraf çekimlerimizden seçtiğimiz örnekleri galerimizdegörüntüleyin
          </p>
          <Link
            href="/galeri"
            className="inline-flex items-center gap-3 glass-dark text-white px-10 py-5 rounded-full text-lg font-bold border-2 border-white/20 hover:border-white/40 hover:bg-white/10 transition-all duration-300"
          >
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
            Galeriyi Görüntüle
          </Link>
        </div>
      </section>

      {/* Contact CTA - Cyberpunk Style */}
      <section className="py-20 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-red-600/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-600/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4">
          <div className="glass-dark rounded-3xl p-12 border border-white/20 neon-red">
            <div className="text-center">
              <h2 className="text-5xl font-black mb-6">
                <span className="gradient-text">Hemen İletişime Geçin!</span>
              </h2>
              <p className="text-2xl mb-10 text-gray-300">
                Size en uygun fotoğrafçılık hizmetini sunmak için buradayız
              </p>

              <div className="flex flex-wrap gap-6 justify-center">
                <a
                  href="tel:+905362928320"
                  className="group flex items-center gap-3 bg-white text-slate-900 px-10 py-5 rounded-full font-black text-lg hover:scale-110 transition-all duration-300 shadow-2xl"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  Telefon Et
                </a>
                <a
                  href="https://wa.me/905362928320"
                  className="flex items-center gap-3 bg-gradient-to-r from-green-600 to-green-500 text-white px-10 py-5 rounded-full font-black text-lg hover:scale-110 transition-all duration-300 neon-amber"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
                <Link
                  href="/iletisim"
                  className="flex items-center gap-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white px-10 py-5 rounded-full font-black text-lg hover:scale-110 transition-all duration-300"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                  Mesaj Gönder
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
