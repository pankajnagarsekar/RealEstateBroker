import { properties } from '@/data/properties';
import PropertyDetailClient from './PropertyDetailClient';

export function generateStaticParams() {
  return properties.map((property) => ({
    id: property.id,
  }));
}

export default async function PropertyDetailPage({ params }: { params: { id: string } }) {
  return <PropertyDetailClient id={params.id} />;
}
