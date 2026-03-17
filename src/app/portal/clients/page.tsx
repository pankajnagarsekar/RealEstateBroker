'use client';

import { useState } from 'react';
import { clients as allClients } from '@/data/clients';
import { Client } from '@/data/types';

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>(allClients);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterInterest, setFilterInterest] = useState('');

  const filteredClients = clients.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesInterest = !filterInterest || c.interestLevel === filterInterest;
    return matchesSearch && matchesInterest;
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this client?')) {
      setClients(clients.filter(c => c.id !== id));
    }
  };

  const getInterestColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-red-500/20 text-red-400';
      case 'medium': return 'bg-yellow-500/20 text-yellow-400';
      case 'low': return 'bg-green-500/20 text-green-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-serif text-white">Clients</h1>
          <p className="text-[#a0a0b0]">Manage your client relationships</p>
        </div>
        <button
          onClick={() => {
            const name = prompt('Client Name:');
            if (name) {
              const email = prompt('Client Email:') || '';
              const phone = prompt('Client Phone:') || '';
              const newClient: Client = {
                id: String(Date.now()),
                name,
                email,
                phone,
                interestLevel: 'medium',
                linkedProperties: [],
                createdAt: new Date().toISOString().split('T')[0],
              };
              setClients([...clients, newClient]);
            }
          }}
          className="px-6 py-3 bg-[#c9a959] text-[#1a1a2e] font-semibold rounded-lg hover:bg-[#d4b86a] transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Client
        </button>
      </div>

      <div className="bg-[#1f1f35] rounded-xl border border-white/5 mb-6">
        <div className="p-4 flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Search clients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-[#1a1a2e] border border-white/10 rounded-lg text-white placeholder-[#a0a0b0] focus:outline-none focus:border-[#c9a959]"
            />
          </div>
          <select
            value={filterInterest}
            onChange={(e) => setFilterInterest(e.target.value)}
            className="px-4 py-2 bg-[#1a1a2e] border border-white/10 rounded-lg text-white focus:outline-none focus:border-[#c9a959]"
          >
            <option value="">All Interest Levels</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      <div className="bg-[#1f1f35] rounded-xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-[#a0a0b0] text-sm font-medium p-4">Name</th>
                <th className="text-left text-[#a0a0b0] text-sm font-medium p-4">Email</th>
                <th className="text-left text-[#a0a0b0] text-sm font-medium p-4">Phone</th>
                <th className="text-left text-[#a0a0b0] text-sm font-medium p-4">Interest</th>
                <th className="text-left text-[#a0a0b0] text-sm font-medium p-4">Properties</th>
                <th className="text-right text-[#a0a0b0] text-sm font-medium p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-white/5">
                  <td className="p-4">
                    <span className="text-white font-medium">{client.name}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-[#a0a0b0]">{client.email}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-[#a0a0b0]">{client.phone}</span>
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getInterestColor(client.interestLevel)}`}>
                      {client.interestLevel}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-[#a0a0b0]">{client.linkedProperties.length} linked</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          const newInterest = prompt('Update interest level (high/medium/low):', client.interestLevel);
                          if (newInterest && ['high', 'medium', 'low'].includes(newInterest)) {
                            setClients(clients.map(c => c.id === client.id ? { ...c, interestLevel: newInterest as Client['interestLevel'] } : c));
                          }
                        }}
                        className="p-2 text-[#a0a0b0] hover:text-white transition-colors"
                        title="Edit"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(client.id)}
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
        {filteredClients.length === 0 && (
          <div className="p-8 text-center text-[#a0a0b0]">
            No clients found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
}
