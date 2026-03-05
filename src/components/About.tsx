export default function About() {
  return (
    <section id="about" className="py-24 bg-[#F8F8F8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-[#FF8C00] font-semibold uppercase tracking-widest text-sm mb-4">
            About Us
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-10 leading-tight">
            A Unique Experience for Every Customer
          </h2>

          <div className="space-y-6 text-lg text-[#525252] leading-relaxed">
            <p>
              We believe in providing a unique experience for each and every customer. Every
              job we undertake at San Luis Obispo Painting Company is unique in its own way.
              While we excel at transforming residential homes, we are also highly experienced
              in the demanding business of commercial property painting.
            </p>
            <p>
              Whether you need a complete painting makeover for your office building,
              restaurant, retail space, or medical office, we are the team to call. We also
              handle smaller, specialized projects with the same level of care. With our
              experienced staff, your job will be completed efficiently and to the highest
              standards.
            </p>
            <p>
              Our goal is to help you &ldquo;choose the color in you.&rdquo; We guide you
              through the decision-making process, providing fresh color options, and then
              stand back while you choose your favorite. From entire house painting to
              specialized tasks like refinishing interior doors in your home—using premium
              products like Sherwin-Williams Alabaster—we ensure beautiful results with
              proper prep and high-quality primer.
            </p>
          </div>

          {/* Accent bar */}
          <div className="mt-12 flex items-center gap-4">
            <div className="h-1 w-16 rounded-full bg-[#FF8C00]" />
            <p className="text-[#525252] font-medium">
              San Luis Obispo Painting Company
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
