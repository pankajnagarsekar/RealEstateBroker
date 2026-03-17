import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="bg-[#1a1a2e] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
            About <span className="text-[#c9a959]">LuxeEstates</span>
          </h1>
          <p className="text-[#a0a0b0] text-lg max-w-2xl mx-auto">
            Redefining luxury real estate since 2009
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-3xl font-serif text-white mb-6">
              Our Story
            </h2>
            <p className="text-[#a0a0b0] leading-relaxed mb-6">
              Founded in 2009, LuxeEstates has grown to become one of the most trusted names in luxury real estate. Our commitment to excellence and personalized service has helped thousands of clients find their dream homes.
            </p>
            <p className="text-[#a0a0b0] leading-relaxed">
              We believe that buying or selling a luxury property is more than a transaction – it's a life-changing experience. Our team of experienced professionals is dedicated to making that experience seamless and exceptional.
            </p>
          </div>
          <div className="relative h-96 rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#c9a959]/20 to-transparent rounded-xl" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-serif text-[#c9a959] mb-2">15+</div>
                <div className="text-white">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { value: '$2B+', label: 'Property Value Sold' },
            { value: '500+', label: 'Properties Sold' },
            { value: '98%', label: 'Client Satisfaction' },
          ].map((stat, index) => (
            <div key={index} className="bg-[#1f1f35] rounded-xl p-8 text-center border border-white/5">
              <div className="text-4xl font-serif text-[#c9a959] mb-2">{stat.value}</div>
              <div className="text-white">{stat.label}</div>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-3xl font-serif text-white mb-8 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Excellence',
                description: 'We strive for excellence in every aspect of our service, from property selection to closing.',
              },
              {
                title: 'Integrity',
                description: 'We conduct our business with the highest level of integrity and transparency.',
              },
              {
                title: 'Client Focus',
                description: 'Our clients are our top priority. We tailor our services to meet their unique requirements.',
              },
            ].map((value, index) => (
              <div key={index} className="bg-[#1f1f35] rounded-xl p-8 border border-white/5">
                <h3 className="text-xl font-serif text-white mb-4">{value.title}</h3>
                <p className="text-[#a0a0b0]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <h2 className="text-3xl font-serif text-white mb-6">
            Ready to Find Your Dream Home?
          </h2>
          <p className="text-[#a0a0b0] mb-8 max-w-2xl mx-auto">
            Browse our exclusive collection of luxury properties or contact our team for personalized assistance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/listings"
              className="px-8 py-4 bg-[#c9a959] text-[#1a1a2e] font-semibold rounded-lg hover:bg-[#d4b86a] transition-all duration-200"
            >
              View Properties
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-[#c9a959] text-[#c9a959] font-semibold rounded-lg hover:bg-[#c9a959] hover:text-[#1a1a2e] transition-all duration-200"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
