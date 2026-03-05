import { Star } from 'lucide-react'

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-[#FF8C00] font-semibold uppercase tracking-widest text-sm mb-4">
          Reviews
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
          What Our Customers Say
        </h2>

        {/* Stars */}
        <div className="flex justify-center gap-1 mb-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={28} className="text-[#FF8C00] fill-[#FF8C00]" />
          ))}
        </div>

        <p className="text-[#525252] text-lg max-w-xl mx-auto mb-10">
          See what our customers are saying about us on Google Reviews.
        </p>

        <a
          href="https://www.google.com/maps/place/San+Luis+Obispo+Painting+Company"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#FF8C00] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
        >
          Read Our Google Reviews
        </a>
      </div>
    </section>
  )
}
