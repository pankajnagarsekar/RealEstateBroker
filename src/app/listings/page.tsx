'use client';

import { useState } from 'react';
import Link from 'next/link';
import { properties as allProperties } from '@/data/properties';
import { Property } from '@/data/types';

export default function ListingsPage() {
  const [properties, setProperties] = useState<Property[]>(allProperties);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const filteredProperties = properties.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !filterStatus || p.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      setProperties(properties.filter(p => p.id !== id));
    }
  };

  const statuses = ['new', 'in-process', 'sold', 'for-sale', 'for-rent'];

  return (
    <div className="container">
      <h1>Property Listings</h1>
      
      <div className="card">
        <h2>All Properties</h2>
        <p>Total: {properties.length}</p>
      </div>

      <div className="card">
        <h2>Filter Properties</h2>
        <form>
          <div className="form-group">
            <label htmlFor="search">Search:</label>
            <input
              id="search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by title, address, or city..."
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="status">Status:</label>
            <select id="status" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="">All Statuses</option>
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </form>
      </div>

      <div className="card">
        <h2>Properties ({filteredProperties.length})</h2>
        
        {filteredProperties.length === 0 ? (
          <p>No properties match your filters.</p>
        ) : (
          <div className="property-list">
            {filteredProperties.map((property) => (
              <div key={property.id} className="property-card">
                {property.images[0] && (
                  <img 
                    src={property.images[0]} 
                    alt={property.title}
                    style={{ maxHeight: '200px', objectFit: 'cover' }}
                  />
                )}
                <h3>{property.title}</h3>
                <div className="price">
                  ${property.price.toLocaleString()}{property.priceType === 'rent' ? '/mo' : ''}
                </div>
                <div className="details">
                  {property.address}, {property.city}, {property.state} {property.zipCode}<br/>
                  {property.bedrooms} bed • {property.bathrooms} bath • {property.sqft.toLocaleString()} sqft<br/>
                  Built: {property.yearBuilt} • Status: {property.status}
                </div>
                <div className="actions">
                  <Link href={`/listings/${property.id}`}>View</Link>
                  <span> | </span>
                  <Link href={`/portal/properties/${property.id}`}>Edit</Link>
                  <span> | </span>
                  <button onClick={() => handleDelete(property.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
