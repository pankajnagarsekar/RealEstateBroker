import Link from 'next/link';
import SearchBar from '@/components/SearchBar';
import PropertyCard from '@/components/PropertyCard';
import BrokerCard from '@/components/BrokerCard';
import { properties } from '@/data/properties';
import { brokers } from '@/data/brokers';

export default function Home() {
  const featuredProperties = properties.slice(0, 6);

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f0f1a]/50 via-[#0f0f1a]/70 to-[#0f0f1a]" />
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920)',
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="text-center mb-12 animate-fadeIn">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight">
              Discover Your
              <br />
              <span className="text-[#c9a959]">Dream Home</span>
            </h1>
            <p className="text-[#a0a0b0] text-lg md:text-xl max-w-2xl mx-auto">
              Experience luxury living with our curated collection of exceptional properties
            </p>
          </div>

          <div className="animate-fadeIn delay-200">
            <SearchBar />
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto animate-fadeIn delay-300">
            {[
              { value: '500+', label: 'Luxury Homes' },
              { value: '$2B+', label: 'Property Value' },
              { value: '15+', label: 'Years Experience' },
              { value: '98%', label: 'Client Satisfaction' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-serif text-[#c9a959] mb-1">{stat.value}</div>
                <div className="text-[#a0a0b0] text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      <section className="py-20 bg-[#0f0f1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slideUp">
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
              Featured <span className="text-[#c9a959]">Properties</span>
            </h2>
            <p className="text-[#a0a0b0] max-w-2xl mx-auto">
              Explore our handpicked selection of the most exceptional properties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property, index) => (
              <div key={property.id} className={`animate-slideUp delay-${index * 100}`}>
                <PropertyCard property={property} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/listings"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#c9a959] text-[#c9a959] font-semibold rounded-lg hover:bg-[#c9a959] hover:text-[#1a1a2e] transition-all duration-200"
            >
              View All Properties
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#1a1a2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-slideUp">
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
              Meet Our <span className="text-[#c9a959]">Brokers</span>
            </h2>
            <p className="text-[#a0a0b0] max-w-2xl mx-auto">
              Our experienced team is dedicated to finding you the perfect property
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {brokers.map((broker, index) => (
              <div key={broker.id} className={`animate-slideUp delay-${index * 100}`}>
                <BrokerCard broker={broker} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0f0f1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-[#1a1a2e] to-[#16213e] rounded-2xl p-8 md:p-12 border border-white/5 animate-scaleIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">
                  Ready to List Your <span className="text-[#c9a959]">Property</span>?
                </h2>
                <p className="text-[#a0a0b0] mb-8">
                  Partner with LuxeEstates and reach discerning buyers across the country. Our marketing expertise ensures maximum visibility for your luxury property.
                </p>
                <Link
                  href="/portal/properties/new"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9a959] text-[#1a1a2e] font-semibold rounded-lg hover:bg-[#d4b86a] transition-all duration-200"
                >
                  Get Started
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
              <div className="hidden md:block">
                <div className="relative h-64 w-full">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#c9a959]/20 to-transparent rounded-xl" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-5xl font-serif text-[#c9a959] mb-2">$500M+</div>
                      <div className="text-white">In Property Sales</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
