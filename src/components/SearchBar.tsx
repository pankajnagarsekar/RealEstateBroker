'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchBar() {
  const router = useRouter();
  const [propertyType, setPropertyType] = useState('');
  const [location, setLocation] = useState('');
  const [priceRange, setPriceRange] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (propertyType) params.set('type', propertyType);
    if (location) params.set('city', location);
    if (priceRange) params.set('price', priceRange);
    router.push(`/listings?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="w-full max-w-4xl mx-auto">
      <div className="bg-[#1a1a2e]/90 backdrop-blur-md rounded-xl p-4 border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.3)]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-[#a0a0b0] text-xs mb-1">Property Type</label>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full px-4 py-3 bg-[#1f1f35] border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-[#c9a959]"
            >
              <option value="">All Types</option>
              <option value="house">House</option>
              <option value="apartment">Apartment</option>
              <option value="condo">Condo</option>
              <option value="villa">Villa</option>
              <option value="land">Land</option>
            </select>
          </div>

          <div>
            <label className="block text-[#a0a0b0] text-xs mb-1">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, State..."
              className="w-full px-4 py-3 bg-[#1f1f35] border border-white/10 rounded-lg text-white text-sm placeholder-[#a0a0b0] focus:outline-none focus:border-[#c9a959]"
            />
          </div>

          <div>
            <label className="block text-[#a0a0b0] text-xs mb-1">Price Range</label>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full px-4 py-3 bg-[#1f1f35] border border-white/10 rounded-lg text-white text-sm focus:outline-none focus:border-[#c9a959]"
            >
              <option value="">Any Price</option>
              <option value="0-500000">Under $500K</option>
              <option value="500000-1000000">$500K - $1M</option>
              <option value="1000000-3000000">$1M - $3M</option>
              <option value="3000000-5000000">$3M - $5M</option>
              <option value="5000000-10000000">$5M - $10M</option>
              <option value="10000000+">$10M+</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-[#c9a959] to-[#d4b86a] text-[#1a1a2e] font-semibold rounded-lg hover:shadow-lg hover:shadow-[#c9a959]/20 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
