import { properties } from '@/data/properties';
import { Property } from '@/data/types';

export function generateStaticParams() {
  return properties.map((property) => ({
    id: property.id,
  }));
}

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = properties.find(p => p.id === params.id) as Property | undefined;

  if (!property) {
    return (
      <div className="container">
        <h1>Property Not Found</h1>
        <p>The property you're looking for doesn't exist.</p>
        <a href="/portal/properties" style={{ color: '#000' }}>Back to Properties List</a>
      </div>
    );
  }

  const handleExport = () => {
    const dataStr = JSON.stringify(property, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${property.title.replace(/\s+/g, '_')}_property.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container">
      <h1>{property.title}</h1>
      
      <div className="card">
        <h2>Property Details</h2>
        
        {property.images[0] && (
          <img 
            src={property.images[0]} 
            alt={property.title}
            style={{ maxWidth: '100%', height: 'auto', maxHeight: '400px', objectFit: 'cover' }}
          />
        )}

        <div className="details">
          <p><strong>Price:</strong> ${property.price.toLocaleString()}{property.priceType === 'rent' ? '/mo' : ''}</p>
          <p><strong>Address:</strong> {property.address}, {property.city}, {property.state} {property.zipCode}</p>
          <p><strong>Bedrooms:</strong> {property.bedrooms}</p>
          <p><strong>Bathrooms:</strong> {property.bathrooms}</p>
          <p><strong>Square Feet:</strong> {property.sqft.toLocaleString()}</p>
          <p><strong>Year Built:</strong> {property.yearBuilt}</p>
          <p><strong>Property Type:</strong> {property.propertyType}</p>
          <p><strong>Status:</strong> {property.status}</p>
        </div>

        {property.description && (
          <div style={{ marginTop: '1rem' }}>
            <h3>Description</h3>
            <p>{property.description}</p>
          </div>
        )}

        {property.amenities && property.amenities.length > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <h3>Amenities</h3>
            <ul style={{ marginLeft: '1.5rem' }}>
              {property.amenities.map((amenity, index) => (
                <li key={index}>{amenity}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="card">
        <h2>Actions</h2>
        <div style={{ marginTop: '1rem' }}>
          <a href="/portal/properties" style={{ color: '#000', marginRight: '1rem' }}>Back to Properties List</a>
          <button onClick={handleExport}>Export Property</button>
        </div>
      </div>
    </div>
  );
}