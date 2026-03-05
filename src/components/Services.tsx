import Image from 'next/image'
import { Home, Paintbrush, Layers, Building2 } from 'lucide-react'

const services = [
  {
    title: 'Exterior Painting',
    description:
      'Protect and beautify your property from the outside in with our premium exterior painting services, designed to withstand the elements and boost curb appeal.',
    icon: Home,
    image: '/imagesr/house exterior paint.jpeg',
    imageAlt: 'Exterior house painting',
  },
  {
    title: 'Wood Staining and Finishing',
    description:
      'Enhance the natural beauty of your woodwork. We provide meticulous staining and finishing for decks, fences, doors, and trim.',
    icon: Layers,
    image: '/imagesr/stainingandfinishing.jpg',
    imageAlt: 'Wood staining and finishing',
  },
  {
    title: 'Interior Painting',
    description:
      'Transform your living or workspaces. From single rooms to entire estates, we deliver flawless finishes with minimal disruption to your daily life.',
    icon: Paintbrush,
    image: '/imagesr/interiorpaiont.jpg',
    imageAlt: 'Interior painting',
  },
  {
    title: 'Farm Land Painting',
    description:
      'Specialized painting for agricultural structures. We use durable, long-lasting coatings suited for barns, outbuildings, and farm equipment.',
    icon: Building2,
    image: '/imagesr/farmhouse.jpg',
    imageAlt: 'Farm land painting',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#FF8C00] font-semibold uppercase tracking-widest text-sm mb-4">
            What We Do
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-black">
            Our Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all"
              >
                {/* Image */}
                <div className="relative h-56 w-full">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-8 bg-[#F8F8F8]">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-xl bg-[#FF8C00]/10">
                      <Icon size={22} className="text-[#FF8C00]" />
                    </div>
                    <h3 className="text-xl font-bold text-black">{service.title}</h3>
                  </div>
                  <p className="text-[#525252] leading-relaxed">{service.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
