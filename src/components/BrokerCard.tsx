'use client';

import Image from 'next/image';
import { Broker } from '@/data/types';

interface BrokerCardProps {
  broker: Broker;
}

export default function BrokerCard({ broker }: BrokerCardProps) {
  return (
    <div className="bg-[#1f1f35] rounded-xl border border-white/5 overflow-hidden hover:border-[#c9a959]/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(201,169,89,0.15)]">
      <div className="relative h-64">
        <Image
          src={broker.photo}
          alt={broker.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-white font-semibold text-xl mb-1">{broker.name}</h3>
        <p className="text-[#c9a959] text-sm mb-4">{broker.title}</p>
        <p className="text-[#a0a0b0] text-sm mb-6 line-clamp-3">{broker.bio}</p>
        <div className="space-y-2 text-sm">
          <a
            href={`tel:${broker.phone}`}
            className="flex items-center gap-2 text-[#a0a0b0] hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            {broker.phone}
          </a>
          <a
            href={`mailto:${broker.email}`}
            className="flex items-center gap-2 text-[#a0a0b0] hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {broker.email}
          </a>
        </div>
        <button className="w-full mt-6 px-5 py-3 bg-[#c9a959] text-[#1a1a2e] font-semibold rounded hover:bg-[#d4b86a] transition-all duration-200">
          Contact Broker
        </button>
      </div>
    </div>
  );
}
