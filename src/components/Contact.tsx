'use client'

import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { useState } from 'react'

const hours = [
  { day: 'Monday', time: '7:30am – 5:00pm' },
  { day: 'Tuesday', time: '7:30am – 5:00pm' },
  { day: 'Wednesday', time: '7:30am – 5:00pm' },
  { day: 'Thursday', time: '7:30am – 5:00pm' },
  { day: 'Friday', time: '7:30am – 5:00pm' },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    details: '',
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-[#FF8C00] font-semibold uppercase tracking-widest text-sm mb-4">
            Get In Touch
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-black">
            Contact Us
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact info */}
          <div className="space-y-10">
            <div>
              <h3 className="text-xl font-bold text-black mb-6">Contact Information</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-xl bg-[#FF8C00]/10 flex-shrink-0">
                    <MapPin size={20} className="text-[#FF8C00]" />
                  </div>
                  <div>
                    <p className="font-semibold text-black">Address</p>
                    <p className="text-[#525252]">225 Tank Farm Rd, San Luis Obispo, CA 93401</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-xl bg-[#FF8C00]/10 flex-shrink-0">
                    <Phone size={20} className="text-[#FF8C00]" />
                  </div>
                  <div>
                    <p className="font-semibold text-black">Phone</p>
                    <a
                      href="tel:8055419946"
                      className="text-[#FF8C00] hover:opacity-80 transition-opacity"
                    >
                      805-541-9946
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-xl bg-[#FF8C00]/10 flex-shrink-0">
                    <Mail size={20} className="text-[#FF8C00]" />
                  </div>
                  <div>
                    <p className="font-semibold text-black">Email</p>
                    <a
                      href="mailto:Info@SLOpaintingCompany.com"
                      className="text-[#FF8C00] hover:opacity-80 transition-opacity"
                    >
                      Info@SLOpaintingCompany.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Office hours */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 rounded-xl bg-[#FF8C00]/10">
                  <Clock size={20} className="text-[#FF8C00]" />
                </div>
                <h3 className="text-xl font-bold text-black">Office Hours</h3>
              </div>
              <div className="space-y-2">
                {hours.map(({ day, time }) => (
                  <div key={day} className="flex justify-between text-[#525252]">
                    <span className="font-medium">{day}</span>
                    <span>{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Google Maps embed */}
          <div className="rounded-2xl overflow-hidden shadow-sm h-64">
            <iframe
              src="https://maps.google.com/maps?q=35.246038,-120.666598&z=16&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="San Luis Obispo Painting Company location"
            />
          </div>
        </div>

        {/* Quote request form — full width below */}
        <div className="mt-16">
          <div className="bg-[#F8F8F8] rounded-2xl p-8 shadow-sm max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-black mb-6">Request a Quote</h3>
            <form className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-black mb-1.5">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-black placeholder:text-gray-400 focus:outline-none focus:border-[#FF8C00] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-black mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-black placeholder:text-gray-400 focus:outline-none focus:border-[#FF8C00] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-black mb-1.5">
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="(805) 000-0000"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-black placeholder:text-gray-400 focus:outline-none focus:border-[#FF8C00] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="details" className="block text-sm font-semibold text-black mb-1.5">
                  Project Details
                </label>
                <textarea
                  id="details"
                  name="details"
                  rows={5}
                  value={form.details}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-black placeholder:text-gray-400 focus:outline-none focus:border-[#FF8C00] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#FF8C00] text-white py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity"
              >
                Submit Quote Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
