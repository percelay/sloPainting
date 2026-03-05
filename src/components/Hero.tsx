import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center">
      {/* Background image */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="/imagesr/paint hero.png"
          alt="Professional painting services in San Luis Obispo"
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/55" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32">
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
          Choose the{' '}
          <span className="text-[#FF8C00]">Color in You</span>
        </h1>
        <p className="text-xl md:text-2xl text-white/85 max-w-2xl mb-10 leading-relaxed">
          Expert residential, commercial, and agricultural painting services
          tailored to your unique needs in San Luis Obispo.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="#contact"
            className="bg-[#FF8C00] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            Request a Quote
          </Link>
          <Link
            href="#services"
            className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-black transition-colors"
          >
            Our Services
          </Link>
        </div>
      </div>
    </section>
  )
}
