'use client';

import { useState } from 'react';

interface FilterPanelProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  status?: string;
  amenities?: string[];
}

const propertyTypes = ['house', 'apartment', 'condo', 'villa', 'land', 'flat', 'commercial', 'office', 'shop', 'warehouse', 'industrial'];
const amenitiesList = ['Pool', 'Garage', 'Garden', 'Gym', 'Security', 'Ocean View', 'City View', 'Mountain View', 'Lake View', 'Smart Home', 'Wine Cellar', 'Home Theater'];

export default function FilterPanel({ onFilterChange }: FilterPanelProps) {
  const [filters, setFilters] = useState<FilterState>({});
  const [expandedSections, setExpandedSections] = useState<string[]>(['type', 'price', 'beds']);

  const toggleSection = (section: string) => {
    setExpandedSections(prev =>
      prev.includes(section)
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value || undefined };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleAmenityToggle = (amenity: string) => {
    const currentAmenities = filters.amenities || [];
    const newAmenities = currentAmenities.includes(amenity)
      ? currentAmenities.filter(a => a !== amenity)
      : [...currentAmenities, amenity];
    handleFilterChange('amenities', newAmenities.length ? newAmenities : undefined);
  };

  const resetFilters = () => {
    setFilters({});
    onFilterChange({});
  };

  return (
    <div className="bg-[#1f1f35] rounded-xl border border-white/5 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-semibold text-lg">Filters</h3>
        <button
          onClick={resetFilters}
          className="text-[#c9a959] text-sm hover:underline"
        >
          Reset All
        </button>
      </div>

      <div className="space-y-4">
        <div className="border-b border-white/5">
          <button
            onClick={() => toggleSection('type')}
            className="w-full flex items-center justify-between py-3 text-white font-medium"
          >
            Property Type
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.includes('type') ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedSections.includes('type') && (
            <div className="pb-4 space-y-2">
              {propertyTypes.map(type => (
                <label key={type} className="flex items-center gap-2 text-[#a0a0b0] text-sm cursor-pointer hover:text-white">
                  <input
                    type="radio"
                    name="propertyType"
                    checked={filters.type === type}
                    onChange={() => handleFilterChange('type', type)}
                    className="accent-[#c9a959]"
                  />
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </label>
              ))}
            </div>
          )}
        </div>

        <div className="border-b border-white/5">
          <button
            onClick={() => toggleSection('price')}
            className="w-full flex items-center justify-between py-3 text-white font-medium"
          >
            Price Range
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.includes('price') ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedSections.includes('price') && (
            <div className="pb-4 space-y-3">
              <select
                value={filters.maxPrice ? `${filters.minPrice || 0}-${filters.maxPrice}` : ''}
                onChange={(e) => {
                  const [min, max] = e.target.value.split('-').map(Number);
                  handleFilterChange('minPrice', min || undefined);
                  handleFilterChange('maxPrice', max || undefined);
                }}
                className="w-full px-3 py-2 bg-[#1a1a2e] border border-white/10 rounded text-white text-sm focus:outline-none focus:border-[#c9a959]"
              >
                <option value="">Any Price</option>
                <option value="0-500000">Under $500K</option>
                <option value="500000-1000000">$500K - $1M</option>
                <option value="1000000-3000000">$1M - $3M</option>
                <option value="3000000-5000000">$3M - $5M</option>
                <option value="5000000-10000000">$5M - $10M</option>
                <option value="10000000-999999999">$10M+</option>
              </select>
            </div>
          )}
        </div>

        <div className="border-b border-white/5">
          <button
            onClick={() => toggleSection('beds')}
            className="w-full flex items-center justify-between py-3 text-white font-medium"
          >
            Bedrooms
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.includes('beds') ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedSections.includes('beds') && (
            <div className="pb-4 flex gap-2">
              {[1, 2, 3, 4, 5].map(num => (
                <button
                  key={num}
                  onClick={() => handleFilterChange('bedrooms', filters.bedrooms === num ? undefined : num)}
                  className={`flex-1 py-2 rounded text-sm font-medium transition-colors ${
                    filters.bedrooms === num
                      ? 'bg-[#c9a959] text-[#1a1a2e]'
                      : 'bg-[#1a1a2e] text-white hover:bg-[#2a2a4e]'
                  }`}
                >
                  {num}{num === 5 ? '+' : ''}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="border-b border-white/5">
          <button
            onClick={() => toggleSection('baths')}
            className="w-full flex items-center justify-between py-3 text-white font-medium"
          >
            Bathrooms
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.includes('baths') ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedSections.includes('baths') && (
            <div className="pb-4 flex gap-2">
              {[1, 2, 3, 4].map(num => (
                <button
                  key={num}
                  onClick={() => handleFilterChange('bathrooms', filters.bathrooms === num ? undefined : num)}
                  className={`flex-1 py-2 rounded text-sm font-medium transition-colors ${
                    filters.bathrooms === num
                      ? 'bg-[#c9a959] text-[#1a1a2e]'
                      : 'bg-[#1a1a2e] text-white hover:bg-[#2a2a4e]'
                  }`}
                >
                  {num}{num === 4 ? '+' : ''}
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <button
            onClick={() => toggleSection('amenities')}
            className="w-full flex items-center justify-between py-3 text-white font-medium"
          >
            Amenities
            <svg
              className={`w-5 h-5 transition-transform ${expandedSections.includes('amenities') ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedSections.includes('amenities') && (
            <div className="pb-4 grid grid-cols-2 gap-2">
              {amenitiesList.map(amenity => (
                <label key={amenity} className="flex items-center gap-2 text-[#a0a0b0] text-xs cursor-pointer hover:text-white">
                  <input
                    type="checkbox"
                    checked={filters.amenities?.includes(amenity) || false}
                    onChange={() => handleAmenityToggle(amenity)}
                    className="accent-[#c9a959] rounded"
                  />
                  {amenity}
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
