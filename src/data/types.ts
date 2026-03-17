export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  priceType: 'sale' | 'rent';
  address: string;
  city: string;
  state: string;
  zipCode: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  yearBuilt: number;
  propertyType: 'house' | 'apartment' | 'condo' | 'villa' | 'land' | 'flat' | 'hotel' | 'commercial' | 'office' | 'shop' | 'warehouse' | 'industrial';
  status: 'new' | 'in-process' | 'sold' | 'for-sale' | 'for-rent';
  images: string[];
  amenities: string[];
  brokerId: string;
  latitude?: number;
  longitude?: number;
  documents?: { name: string; url: string }[];
  createdAt: string;
}

export interface Broker {
  id: string;
  name: string;
  title: string;
  photo: string;
  phone: string;
  email: string;
  bio: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  interestLevel: 'high' | 'medium' | 'low';
  linkedProperties: string[];
  createdAt: string;
}
