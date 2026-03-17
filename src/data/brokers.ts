import { Broker } from './types';

export const brokers: Broker[] = [
  {
    id: '1',
    name: 'Victoria Sterling',
    title: 'Senior Luxury Broker',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    phone: '+1 (305) 555-0101',
    email: 'victoria@luxeestates.com',
    bio: 'With over 15 years in luxury real estate, Victoria specializes in waterfront properties and has closed over $500M in transactions.',
  },
  {
    id: '2',
    name: 'James Crawford',
    title: 'Executive Broker',
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
    phone: '+1 (212) 555-0202',
    email: 'james@luxeestates.com',
    bio: 'James brings a decade of experience in high-end Manhattan properties, known for his attention to detail and client dedication.',
  },
  {
    id: '3',
    name: 'Sophia Martinez',
    title: 'Premier Estate Agent',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
    phone: '+1 (858) 555-0303',
    email: 'sophia@luxeestates.com',
    bio: 'Sophia specializes in coastal properties and has a reputation for finding the perfect home for discerning buyers.',
  },
  {
    id: '4',
    name: 'Michael Chen',
    title: 'Investment Specialist',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    phone: '+1 (213) 555-0404',
    email: 'michael@luxeestates.com',
    bio: 'Michael focuses on investment properties and commercial real estate, helping clients build their portfolio.',
  },
];

export const getBrokerById = (id: string): Broker | undefined => {
  return brokers.find(b => b.id === id);
};
