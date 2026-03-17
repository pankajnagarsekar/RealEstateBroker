'use client';

import Link from 'next/link';
import { properties } from '@/data/properties';
import { clients } from '@/data/clients';

export default function DashboardPage() {
  const totalProperties = properties.length;
  const newProperties = properties.filter(p => p.status === 'new').length;
  const inProcess = properties.filter(p => p.status === 'in-process').length;
  const sold = properties.filter(p => p.status === 'sold').length;
  const totalClients = clients.length;

  const recentProperties = properties.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-white">Dashboard</h1>
        <p className="text-[#a0a0b0]">Welcome back! Here's an overview of your portfolio.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-[#1f1f35] rounded-xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-full bg-[#c9a959]/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-[#c9a959]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-serif text-white mb-1">{totalProperties}</div>
          <div className="text-[#a0a0b0] text-sm">Total Properties</div>
        </div>

        <div className="bg-[#1f1f35] rounded-xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-serif text-white mb-1">{inProcess}</div>
          <div className="text-[#a0a0b0] text-sm">In Process</div>
        </div>

        <div className="bg-[#1f1f35] rounded-xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-serif text-white mb-1">{sold}</div>
          <div className="text-[#a0a0b0] text-sm">Sold</div>
        </div>

        <div className="bg-[#1f1f35] rounded-xl p-6 border border-white/5">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
          <div className="text-3xl font-serif text-white mb-1">{totalClients}</div>
          <div className="text-[#a0a0b0] text-sm">Total Clients</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#1f1f35] rounded-xl border border-white/5">
          <div className="flex items-center justify-between p-6 border-b border-white/5">
            <h2 className="text-xl font-serif text-white">Recent Properties</h2>
            <Link href="/portal/properties" className="text-[#c9a959] text-sm hover:underline">
              View All
            </Link>
          </div>
          <div className="divide-y divide-white/5">
            {recentProperties.map((property) => (
              <div key={property.id} className="p-4 flex items-center justify-between hover:bg-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-12 rounded-lg bg-[#1a1a2e] overflow-hidden">
                    <img src={property.images[0]} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-white font-medium">{property.title}</div>
                    <div className="text-[#a0a0b0] text-sm">{property.city}, {property.state}</div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  property.status === 'for-sale' ? 'bg-green-500/20 text-green-400' :
                  property.status === 'for-rent' ? 'bg-blue-500/20 text-blue-400' :
                  property.status === 'sold' ? 'bg-red-500/20 text-red-400' :
                  'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {property.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#1f1f35] rounded-xl border border-white/5">
          <div className="flex items-center justify-between p-6 border-b border-white/5">
            <h2 className="text-xl font-serif text-white">Quick Actions</h2>
          </div>
          <div className="p-6 grid grid-cols-2 gap-4">
            <Link
              href="/portal/properties/new"
              className="p-4 bg-[#c9a959]/10 rounded-xl border border-[#c9a959]/20 hover:border-[#c9a959]/40 transition-colors text-center"
            >
              <svg className="w-8 h-8 mx-auto mb-2 text-[#c9a959]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <div className="text-white font-medium">Add Property</div>
            </Link>
            <Link
              href="/portal/clients"
              className="p-4 bg-purple-500/10 rounded-xl border border-purple-500/20 hover:border-purple-500/40 transition-colors text-center"
            >
              <svg className="w-8 h-8 mx-auto mb-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              <div className="text-white font-medium">Add Client</div>
            </Link>
            <Link
              href="/listings"
              className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-colors text-center"
            >
              <svg className="w-8 h-8 mx-auto mb-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              <div className="text-white font-medium">View Listings</div>
            </Link>
            <Link
              href="/portal/dashboard"
              className="p-4 bg-green-500/10 rounded-xl border border-green-500/20 hover:border-green-500/40 transition-colors text-center"
            >
              <svg className="w-8 h-8 mx-auto mb-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <div className="text-white font-medium">View Reports</div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
