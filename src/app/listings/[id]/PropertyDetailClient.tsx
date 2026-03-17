'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getPropertyById } from '@/data/properties';
import { getBrokerById } from '@/data/brokers';
import { Property } from '@/data/types';

export default function PropertyDetailClient({ id }: { id: string }) {
  const [property, setProperty] = useState<Property | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const prop = getPropertyById(id);
    setProperty(prop || null);
    
    if (prop) {
      const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
      setIsFavorite(favorites.includes(prop.id));
    }
  }, [id]);

  const toggleFavorite = () => {
    if (!property) return;
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    let newFavorites;
    if (isFavorite) {
      newFavorites = favorites.filter((fid: string) => fid !== property.id);
    } else {
      newFavorites = [...favorites, property.id];
    }
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
    setIsFavorite(!isFavorite);
  };

  const formatPrice = (price: number, priceType: string) => {
    if (priceType === 'rent') {
      return `$${price.toLocaleString()}/month`;
    }
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(1)} Million`;
    }
    return `$${price.toLocaleString()}`;
  };

  if (!property) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif text-white mb-4">Property Not Found</h1>
          <Link href="/listings" className="text-[#c9a959] hover:underline">
            Back to Listings
          </Link>
        </div>
      </div>
    );
  }

  const broker = getBrokerById(property.brokerId);

  return (
    <div className="min-h-screen pt-20">
      <div className="relative h-[50vh] md:h-[60vh]">
        <Image
          src={property.images[currentImageIndex]}
          alt={property.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f1a] via-transparent to-transparent" />
        
        <button
          onClick={toggleFavorite}
          className="absolute top-4 right-4 w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center transition-colors hover:bg-black/70"
        >
          <svg
            className={`w-6 h-6 ${isFavorite ? 'text-red-500 fill-current' : 'text-white'}`}
            fill={isFavorite ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        <div className="absolute bottom-4 left-4 right-4 flex gap-2 overflow-x-auto pb-2">
          {property.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`relative w-20 h-14 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors ${
                currentImageIndex === index ? 'border-[#c9a959]' : 'border-transparent'
              }`}
            >
              <Image src={image} alt="" fill className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <span className="inline-block px-3 py-1 bg-[#c9a959] text-[#1a1a2e] text-sm font-semibold rounded-full mb-4">
                {property.status === 'for-sale' ? 'For Sale' : property.status === 'for-rent' ? 'For Rent' : property.status}
              </span>
              <h1 className="text-3xl md:text-4xl font-serif text-white mb-2">{property.title}</h1>
              <p className="text-[#a0a0b0]">
                {property.address}, {property.city}, {property.state} {property.zipCode}
              </p>
            </div>

            <div className="text-4xl font-serif text-[#c9a959] mb-8">
              {formatPrice(property.price, property.priceType)}
            </div>

            <div className="flex flex-wrap gap-6 py-6 border-y border-white/10 mb-8">
              <div className="flex items-center gap-2 text-white">
                <svg className="w-6 h-6 text-[#c9a959]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span className="font-semibold">{property.bedrooms}</span>
                <span className="text-[#a0a0b0]">Bedrooms</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <svg className="w-6 h-6 text-[#c9a959]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                </svg>
                <span className="font-semibold">{property.bathrooms}</span>
                <span className="text-[#a0a0b0]">Bathrooms</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <svg className="w-6 h-6 text-[#c9a959]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                <span className="font-semibold">{property.sqft.toLocaleString()}</span>
                <span className="text-[#a0a0b0]">Sq Ft</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <svg className="w-6 h-6 text-[#c9a959]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="font-semibold">{property.yearBuilt}</span>
                <span className="text-[#a0a0b0]">Year Built</span>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-serif text-white mb-4">Description</h2>
              <p className="text-[#a0a0b0] leading-relaxed">{property.description}</p>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-serif text-white mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {property.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-2 text-[#a0a0b0]">
                    <svg className="w-5 h-5 text-[#c9a959]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {amenity}
                  </div>
                ))}
              </div>
            </div>

            {property.latitude && property.longitude && (
              <div>
                <h2 className="text-2xl font-serif text-white mb-4">Location</h2>
                <div className="bg-[#1f1f35] rounded-xl h-64 flex items-center justify-center text-[#a0a0b0]">
                  Map view - Lat: {property.latitude}, Lng: {property.longitude}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            {broker && (
              <div className="bg-[#1f1f35] rounded-xl p-6 border border-white/5 sticky top-24">
                <h3 className="text-xl font-serif text-white mb-4">Listed By</h3>
                <div className="flex items-center gap-4 mb-4">
                  <Image
                    src={broker.photo}
                    alt={broker.name}
                    width={60}
                    height={60}
                    className="rounded-full object-cover"
                  />
                  <div>
                    <div className="text-white font-semibold">{broker.name}</div>
                    <div className="text-[#c9a959] text-sm">{broker.title}</div>
                  </div>
                </div>
                <div className="space-y-3 text-sm mb-6">
                  <a href={`tel:${broker.phone}`} className="flex items-center gap-2 text-[#a0a0b0] hover:text-white">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {broker.phone}
                  </a>
                  <a href={`mailto:${broker.email}`} className="flex items-center gap-2 text-[#a0a0b0] hover:text-white">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    {broker.email}
                  </a>
                </div>
                <button className="w-full px-6 py-3 bg-[#c9a959] text-[#1a1a2e] font-semibold rounded-lg hover:bg-[#d4b86a] transition-colors mb-3">
                  Contact Broker
                </button>
                <button 
                  onClick={() => {
                    const url = `https://wa.me/?text=Check out this property: ${property.title}`;
                    window.open(url, '_blank');
                  }}
                  className="w-full px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Share on WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12">
          <Link
            href="/listings"
            className="inline-flex items-center gap-2 text-[#c9a959] hover:underline"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Listings
          </Link>
        </div>
      </div>
    </div>
  );
}
