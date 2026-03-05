import { Star } from 'lucide-react'

const reviews = [
  {
    name: 'Michael Wiley',
    role: 'Local Guide · 22 reviews · 13 photos',
    body: 'Me and my wife could not be happier with the way the inside of our house looks. The price for the work performed was very reasonable and most importantly we had an immediate trust factor with Joe. He was very friendly, straight forward and professional. Joe and his team by far exceeded our expectations. They were very punctual and showed up when they said they would. They addressed all concerns we had and communicated each step of the way. I highly recommend Joe and his team for all your painting needs.',
  },
  {
    name: 'Lloyd Pierce',
    role: '3 reviews',
    body: "When I was looking for someone to lacquer my new kitchen cabinets I called some cabinet shops and asked them who they recommended. Joe's name came up. He gave me a fair price and worked me in when it fit my schedule. I can't say enough good about Joe and his boys and the crew at San Luis Obispo Painting Co. They were all very professional, friendly, on time and nice guys. They lacquered my new kitchen cabinets and did a fantastic job. I highly recommend them.",
  },
  {
    name: 'Johnny Dayter',
    role: 'Local Guide · 20 reviews · 53 photos',
    body: 'I enjoyed working with SLO painting company. It truly was a rewarding experience. Thanks guys. Kind regards, Johnny the happy painter.',
  },
  {
    name: 'Cayucos Car Show',
    role: '3 reviews',
    body: 'Joe and his team are hands down the best painting company on the Central Coast!',
  },
  {
    name: 'Sara Wilson',
    role: '4 reviews',
    body: 'They are amazing kind and so helpful!!!',
  },
  {
    name: 'Angela Robinson-Platz',
    role: 'Local Guide · 2 reviews · 2 photos',
    body: 'Outstanding work, staff and customer service.',
  },
]

function Stars() {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={16} className="text-[#FF8C00] fill-[#FF8C00]" />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#FF8C00] font-semibold uppercase tracking-widest text-sm mb-4">
            Reviews
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-black">
            What Our Customers Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl p-7 shadow-sm flex flex-col gap-3"
            >
              <Stars />
              <p className="text-[#525252] leading-relaxed text-sm flex-1">{review.body}</p>
              <div className="pt-3 border-t border-gray-100">
                <p className="font-semibold text-black">{review.name}</p>
                <p className="text-xs text-[#525252] mt-0.5">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
