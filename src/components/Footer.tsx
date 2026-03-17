import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif text-2xl text-white tracking-wide">
                Luxe<span className="text-[#c9a959]">Estates</span>
              </span>
            </Link>
            <p className="text-[#a0a0b0] text-sm leading-relaxed">
              Your trusted partner in luxury real estate. We connect discerning buyers with exceptional properties.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Listings', 'Brokers', 'About', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-[#a0a0b0] text-sm hover:text-[#c9a959] transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-3 text-sm text-[#a0a0b0]">
              <li>123 Luxury Lane</li>
              <li>Miami, FL 33101</li>
              <li className="pt-2">+1 (305) 555-0100</li>
              <li>info@luxeestates.com</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Newsletter</h4>
            <p className="text-[#a0a0b0] text-sm mb-4">
              Subscribe for exclusive listings and market updates.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-[#1f1f35] border border-white/10 rounded text-white text-sm placeholder-[#a0a0b0] focus:outline-none focus:border-[#c9a959]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#c9a959] text-[#1a1a2e] text-sm font-semibold rounded hover:bg-[#d4b86a] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#a0a0b0] text-sm">
            © {new Date().getFullYear()} LuxeEstates. All rights reserved.
          </p>
          <div className="flex gap-4">
            {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
              <a
                key={social}
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1f1f35] text-[#a0a0b0] hover:text-[#c9a959] hover:border-[#c9a959] border border-transparent transition-all"
              >
                <span className="sr-only">{social}</span>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
