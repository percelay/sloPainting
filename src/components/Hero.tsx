import Image from 'next/image'
import Link from 'next/link'

export default function Hero() {
  return (
    <section id="hero" className="bg-white min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — text */}
          <div>
            <p className="text-[#FF8C00] font-semibold uppercase tracking-widest text-sm mb-5">
              San Luis Obispo, CA
            </p>
            <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold text-black leading-[1.05] mb-7">
              Choose the{' '}
              <span className="text-[#FF8C00]">Color<br />in You</span>
            </h1>
            <p className="text-lg md:text-xl text-[#525252] leading-relaxed max-w-lg mb-10">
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
                className="border-2 border-black text-black px-8 py-4 rounded-xl font-semibold text-lg hover:bg-black hover:text-white transition-colors"
              >
                Our Services
              </Link>
            </div>

            {/* Trust badges */}
            <div className="mt-14 flex flex-wrap gap-10">
              <div>
                <p className="text-3xl font-bold text-black">10+</p>
                <p className="text-[#525252] text-sm mt-1">Years of Experience</p>
              </div>
              <div className="w-px bg-gray-200 self-stretch" />
              <div>
                <p className="text-3xl font-bold text-black">500+</p>
                <p className="text-[#525252] text-sm mt-1">Projects Completed</p>
              </div>
              <div className="w-px bg-gray-200 self-stretch" />
              <div>
                <p className="text-3xl font-bold text-[#FF8C00]">5★</p>
                <p className="text-[#525252] text-sm mt-1">Google Rating</p>
              </div>
            </div>
          </div>

          {/* Right — image */}
          <div className="relative">
            {/* Orange background blob */}
            <div className="absolute -top-6 -right-6 w-full h-full bg-[#FF8C00]/10 rounded-3xl" />
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-md">
              <Image
                src="/imagesr/paint hero.png"
                alt="Professional painting services in San Luis Obispo"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-md px-6 py-4">
              <p className="text-xs text-[#525252] font-medium uppercase tracking-widest mb-1">
                Serving SLO Since
              </p>
              <p className="text-2xl font-bold text-black">2010</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
