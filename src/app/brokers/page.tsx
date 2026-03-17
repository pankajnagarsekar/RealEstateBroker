import BrokerCard from '@/components/BrokerCard';
import { brokers } from '@/data/brokers';

export default function BrokersPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="bg-[#1a1a2e] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">
            Our <span className="text-[#c9a959]">Brokers</span>
          </h1>
          <p className="text-[#a0a0b0] text-lg max-w-2xl mx-auto">
            Meet our team of experienced professionals dedicated to finding your perfect property
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {brokers.map((broker, index) => (
            <div key={broker.id} className={`animate-slideUp delay-${index * 100}`}>
              <BrokerCard broker={broker} />
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gradient-to-r from-[#1a1a2e] to-[#16213e] rounded-2xl p-8 md:p-12 border border-white/5">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-serif text-white mb-4">
              Join Our Team
            </h2>
            <p className="text-[#a0a0b0] mb-8">
              Are you a talented real estate professional looking to join a premier brokerage? We'd love to hear from you.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9a959] text-[#1a1a2e] font-semibold rounded-lg hover:bg-[#d4b86a] transition-all duration-200"
            >
              Contact Us
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
