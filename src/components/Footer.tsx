import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Image
              src="/imagesr/Group 50.png"
              alt="San Luis Obispo Painting Company"
              width={120}
              height={40}
              className="h-10 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-gray-400 text-sm leading-relaxed">
              Expert residential, commercial, and agricultural painting
              services in San Luis Obispo.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'About', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-[#FF8C00] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#FF8C00] flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  225 Tank Farm Rd,<br />San Luis Obispo, CA 93401
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#FF8C00] flex-shrink-0" />
                <a href="tel:8055419946" className="text-gray-400 hover:text-[#FF8C00] transition-colors text-sm">
                  805-541-9946
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#FF8C00] flex-shrink-0" />
                <a
                  href="mailto:Info@SLOpaintingCompany.com"
                  className="text-gray-400 hover:text-[#FF8C00] transition-colors text-sm"
                >
                  Info@SLOpaintingCompany.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-white mb-5 flex items-center gap-2">
              <Clock size={16} className="text-[#FF8C00]" />
              Office Hours
            </h4>
            <ul className="space-y-2">
              {[
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday',
              ].map((day) => (
                <li key={day} className="flex justify-between text-sm text-gray-400">
                  <span>{day}</span>
                  <span>7:30am – 5:00pm</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} San Luis Obispo Painting Company. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
