import { Client } from './types';

export const clients: Client[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1 (555) 123-4567',
    interestLevel: 'high',
    linkedProperties: ['1', '4'],
    createdAt: '2024-01-10',
  },
  {
    id: '2',
    name: 'Emily Johnson',
    email: 'emily.j@email.com',
    phone: '+1 (555) 234-5678',
    interestLevel: 'medium',
    linkedProperties: ['2'],
    createdAt: '2024-02-05',
  },
  {
    id: '3',
    name: 'Robert Williams',
    email: 'r.williams@email.com',
    phone: '+1 (555) 345-6789',
    interestLevel: 'low',
    linkedProperties: [],
    createdAt: '2024-02-15',
  },
];

export const getClientById = (id: string): Client | undefined => {
  return clients.find(c => c.id === id);
};

export const getClientsByProperty = (propertyId: string): Client[] => {
  return clients.filter(c => c.linkedProperties.includes(propertyId));
};
