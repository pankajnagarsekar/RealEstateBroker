'use client';

import { useState } from 'react';
import Link from 'next/link';
import { properties as allProperties } from '@/data/properties';
import { Property } from '@/data/types';

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>(allProperties);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const filteredProperties = properties.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !filterType || p.propertyType === filterType;
    const matchesStatus = !filterStatus || p.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this property?')) {
      setProperties(properties.filter(p => p.id !== id));
    }
  };

  const propertyTypes = ['house', 'apartment', 'condo', 'villa', 'land', 'flat', 'hotel', 'commercial', 'office', 'shop', 'warehouse', 'industrial'];
  const statuses = ['new', 'in-process', 'sold', 'for-sale', 'for-rent'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-serif text-white">Properties</h1>
          <p className="text-[#a0a0b0]">Manage your property listings</p>
        </div>
        <Link
          href="/portal/properties/new"
          className="px-6 py-3 bg-[#c9a959] text-[#1a1a2e] font-semibold rounded-lg hover:bg-[#d4b86a] transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Property
        </Link>
      </div>

      <div className="bg-[#1f1f35] rounded-xl border border-white/5 mb-6">
        <div className="p-4 flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Search properties..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-[#1a1a2e] border border-white/10 rounded-lg text-white placeholder-[#a0a0b0] focus:outline-none focus:border-[#c9a959]"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-4 py-2 bg-[#1a1a2e] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#c9a959]"
          >
            <option value="">All Types</option>
            {propertyTypes.map(type => (
              <option key={type} value={type}>{type.charAt(0).toUpperCase() + type.slice(1)}</option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 bg-[#1a1a2e] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#c9a959]"
          >
            <option value="">All Statuses</option>
            {statuses.map(status => (
              <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-[#1f1f35] rounded-xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-[#a0a0b0] text-sm font-medium p-4">Property</th>
                <th className="text-left text-[#a0a0b0] text-sm font-medium p-4">Type</th>
                <th className="text-left text-[#a0a0b0] text-sm font-medium p-4">Price</th>
                <th className="text-left text-[#a0a0b0] text-sm font-medium p-4">Status</th>
                <th className="text-left text-[#a0a0b0] text-sm font-medium p-4">Location</th>
                <th className="text-right text-[#a0a0b0] text-sm font-medium p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredProperties.map((property) => (
                <tr key={property.id} className="hover:bg-white/5">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-12 rounded-lg bg-[#1a1a2e] overflow-hidden flex-shrink-0">
                        <img src={property.images[0]} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="text-white font-medium">{property.title}</div>
                        <div className="text-[#a0a0b0] text-sm">{property.bedrooms} bed, {property.bathrooms} bath</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-white capitalize">{property.propertyType}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-[#c9a959] font-medium">
                      ${property.price.toLocaleString()}{property.priceType === 'rent' ? '/mo' : ''}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      property.status === 'for-sale' ? 'bg-green-500/20 text-green-400' :
                      property.status === 'for-rent' ? 'bg-blue-500/20 text-blue-400' :
                      property.status === 'sold' ? 'bg-red-500/20 text-red-400' :
                      property.status === 'new' ? 'bg-[#c9a959]/20 text-[#c9a959]' :
                      'bg-orange-500/20 text-orange-400'
                    }`}>
                      {property.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-white">{property.city}, {property.state}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/listings/${property.id}`}
                        className="p-2 text-[#a0a0b0] hover:text-white transition-colors"
                        title="View"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </Link>
                      <Link
                        href={`/portal/properties/${property.id}`}
                        className="p-2 text-[#a0a0b0] hover:text-white transition-colors"
                        title="Edit"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </Link>
                      <button
                        onClick={() => handleDelete(property.id)}
                        className="p-2 text-[#a0a0b0] hover:text-red-500 transition-colors"
                        title="Delete"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredProperties.length === 0 && (
          <div className="p-8 text-center text-[#a0a0b0]">
            No properties found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
