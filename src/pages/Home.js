import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${search}`);
    }
  };

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Find Medicines Near You</h1>
        <p style={styles.heroSubtitle}>
          Search for medicines, compare prices, and find nearest pharmacy with real-time stock
        </p>
        
        {/* Search Box */}
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search medicine (e.g., Paracetamol 500mg)"
            style={styles.searchInput}
          />
          <button type="submit" style={styles.searchButton}>
            🔍 Search
          </button>
        </form>

        <div style={styles.features}>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>📍</div>
            <h3>Nearby Stores</h3>
            <p>Find pharmacies near you</p>
          </div>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>💊</div>
            <h3>Stock Check</h3>
            <p>Check real-time availability</p>
          </div>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>💰</div>
            <h3>Price Compare</h3>
            <p>Compare medicine prices</p>
          </div>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>📱</div>
            <h3>Reserve Online</h3>
            <p>Reserve & pickup at store</p>
          </div>
        </div>
      </div>

      {/* Demo Results */}
      <div style={styles.demoSection}>
        <h2 style={styles.sectionTitle}>Medicines Available Near You</h2>
        
        <div style={styles.resultsGrid}>
          {/* Medicine Card 1 */}
          <div style={styles.medicineCard}>
            <div style={styles.medicineHeader}>
              <h3 style={styles.storeName}>HealthCare Rx</h3>
              <span style={styles.distance}>📍 1.2 km</span>
            </div>
            <div style={styles.medicineInfo}>
              <h4>Paracetamol 500mg</h4>
              <div style={styles.priceRow}>
                <span style={styles.price}>₹25</span>
                <span style={styles.stock}>In stock: 50 units</span>
              </div>
              <button 
                onClick={() => navigate('/search')}
                style={styles.reserveButton}
              >
                Reserve Now
              </button>
            </div>
          </div>

          {/* Medicine Card 2 */}
          <div style={styles.medicineCard}>
            <div style={styles.medicineHeader}>
              <h3 style={styles.storeName}>Medico Hub</h3>
              <span style={styles.distance}>📍 2.0 km</span>
            </div>
            <div style={styles.medicineInfo}>
              <h4>Dolo 650</h4>
              <div style={styles.priceRow}>
                <span style={styles.price}>₹40</span>
                <span style={styles.stockOut}>Out of stock</span>
              </div>
              <button style={styles.notifyButton}>
                🔔 Notify Me
              </button>
            </div>
          </div>

          {/* Medicine Card 3 */}
          <div style={styles.medicineCard}>
            <div style={styles.medicineHeader}>
              <h3 style={styles.storeName}>City Pharmacy</h3>
              <span style={styles.distance}>📍 0.8 km</span>
            </div>
            <div style={styles.medicineInfo}>
              <h4>Azithromycin 250mg</h4>
              <div style={styles.priceRow}>
                <span style={styles.price}>₹120</span>
                <span style={styles.stock}>In stock: 15 units</span>
              </div>
              <button style={styles.reserveButton}>
                Reserve Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={styles.ctaSection}>
        <h2>Are You a Pharmacy Owner?</h2>
        <p>Join our platform to manage inventory and reach more customers</p>
        <button 
          onClick={() => navigate('/login')}
          style={styles.ctaButton}
        >
          Register Your Store
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '0 1rem',
  },
  hero: {
    backgroundColor: '#0ea5a4',
    color: 'white',
    padding: '3rem 1rem',
    textAlign: 'center',
    borderRadius: '0 0 20px 20px',
  },
  heroTitle: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
  },
  heroSubtitle: {
    fontSize: '1.2rem',
    opacity: 0.9,
    maxWidth: '600px',
    margin: '0 auto 2rem',
  },
  searchForm: {
    maxWidth: '600px',
    margin: '2rem auto',
    display: 'flex',
    gap: '10px',
  },
  searchInput: {
    flex: 1,
    padding: '1rem',
    fontSize: '1rem',
    border: 'none',
    borderRadius: '10px',
  },
  searchButton: {
    backgroundColor: '#f97316',
    color: 'white',
    border: 'none',
    padding: '0 2rem',
    borderRadius: '10px',
    fontSize: '1rem',
    cursor: 'pointer',
  },
  features: {
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem',
    marginTop: '3rem',
    flexWrap: 'wrap',
  },
  feature: {
    textAlign: 'center',
    padding: '1rem',
    minWidth: '150px',
  },
  featureIcon: {
    fontSize: '2.5rem',
    marginBottom: '0.5rem',
  },
  demoSection: {
    maxWidth: '1200px',
    margin: '3rem auto',
    padding: '0 1rem',
  },
  sectionTitle: {
    fontSize: '2rem',
    color: '#333',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  resultsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  medicineCard: {
    backgroundColor: 'white',
    borderRadius: '15px',
    padding: '1.5rem',
    boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s',
  },
  medicineHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
    borderBottom: '2px solid #f0f0f0',
    paddingBottom: '0.5rem',
  },
  storeName: {
    margin: 0,
    color: '#0ea5a4',
  },
  distance: {
    color: '#666',
    fontSize: '0.9rem',
  },
  medicineInfo: {
    marginTop: '1rem',
  },
  priceRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: '1rem 0',
  },
  price: {
    fontSize: '1.8rem',
    fontWeight: 'bold',
    color: '#333',
  },
  stock: {
    color: '#10b981',
    fontWeight: 'bold',
  },
  stockOut: {
    color: '#ef4444',
    fontWeight: 'bold',
  },
  reserveButton: {
    width: '100%',
    backgroundColor: '#0ea5a4',
    color: 'white',
    border: 'none',
    padding: '0.8rem',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
    marginTop: '0.5rem',
  },
  notifyButton: {
    width: '100%',
    backgroundColor: '#f97316',
    color: 'white',
    border: 'none',
    padding: '0.8rem',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
    marginTop: '0.5rem',
  },
  ctaSection: {
    backgroundColor: '#f8fafc',
    padding: '3rem 1rem',
    textAlign: 'center',
    marginTop: '3rem',
    borderRadius: '20px',
  },
  ctaButton: {
    backgroundColor: '#0ea5a4',
    color: 'white',
    border: 'none',
    padding: '1rem 3rem',
    borderRadius: '10px',
    fontSize: '1.2rem',
    cursor: 'pointer',
    marginTop: '1rem',
  }
};

export default Home;