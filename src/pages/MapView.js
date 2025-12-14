import React, { useState } from 'react';

const MapView = () => {
  const [selectedStore, setSelectedStore] = useState(null);
  const [center, setCenter] = useState({ lat: 28.6139, lng: 77.2090 });

  const stores = [
    { id: 1, name: 'HealthCare Rx', lat: 28.6139, lng: 77.2090, distance: 1.2, stock: 50, price: 25 },
    { id: 2, name: 'Medico Hub', lat: 28.6200, lng: 77.2150, distance: 2.0, stock: 0, price: 28 },
    { id: 3, name: 'City Pharmacy', lat: 28.6089, lng: 77.2030, distance: 0.8, stock: 15, price: 22 },
    { id: 4, name: 'Apollo Medicals', lat: 28.6000, lng: 77.2200, distance: 3.5, stock: 100, price: 30 },
  ];

  // Generate static map URL (no API key needed for some providers)
  const getStaticMapUrl = () => {
    const markers = stores.map(store => 
      `markers=color:${store.stock > 0 ? 'green' : 'red'}%7Clabel:${store.id}%7C${store.lat},${store.lng}`
    ).join('&');
    
    return `https://maps.googleapis.com/maps/api/staticmap?center=${center.lat},${center.lng}&zoom=13&size=800x400&${markers}&key=YOUR_API_KEY`;
  };

  return (
    <div style={styles.container}>
      <h1>Find Pharmacies on Map</h1>
      
      {/* Static Map Image */}
      <div style={styles.mapContainer}>
        <img 
          src={getStaticMapUrl()} 
          alt="Pharmacy Locations" 
          style={styles.staticMap}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://via.placeholder.com/800x400/4A90E2/FFFFFF?text=Google+Maps+API+Key+Required';
          }}
        />
        
        {/* Interactive overlay markers */}
        {stores.map((store) => (
          <div
            key={store.id}
            onClick={() => setSelectedStore(store)}
            style={{
              position: 'absolute',
              left: `${((store.lng - 77.20) * 100) + 50}%`,
              top: `${((28.62 - store.lat) * 100) + 50}%`,
              width: '20px',
              height: '20px',
              backgroundColor: store.stock > 0 ? '#10b981' : '#ef4444',
              borderRadius: '50%',
              border: '2px solid white',
              cursor: 'pointer',
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </div>
      
      {/* Rest of your component remains the same */}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '2rem auto',
    padding: '0 1rem',
  },
  mapContainer: {
    position: 'relative',
    width: '100%',
    height: '400px',
    marginBottom: '2rem',
  },
  staticMap: {
    width: '100%',
    height: '100%',
    borderRadius: '10px',
  },
};

export default MapView;