import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Search = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const searchQuery = queryParams.get('q') || '';

  const [filters, setFilters] = useState({
    inStock: false,
    sortBy: 'price',
    radius: 5,
  });

  const [searchTerm, setSearchTerm] = useState(searchQuery);

  // All available medicines
  const allMedicines = [
    { id: 1, name: 'Paracetamol 500mg', brand: 'Generic', store: 'HealthCare Rx', price: 25, stock: 50, distance: 1.2 },
    { id: 2, name: 'Dolo 650', brand: 'Micro Labs', store: 'Medico Hub', price: 40, stock: 0, distance: 2.0 },
    { id: 3, name: 'Azithromycin 250mg', brand: 'Cipla', store: 'City Pharmacy', price: 120, stock: 15, distance: 0.8 },
    { id: 4, name: 'Vitamin C 500mg', brand: 'Becosules', store: 'Apollo Medicals', price: 150, stock: 100, distance: 3.5 },
    { id: 5, name: 'Cetirizine 10mg', brand: 'Cetrizine', store: 'Wellness Pharmacy', price: 20, stock: 30, distance: 1.5 },
    { id: 6, name: 'Paracetamol 650mg', brand: 'Crocin', store: 'Medico Hub', price: 45, stock: 25, distance: 2.0 },
    { id: 7, name: 'Amoxicillin 250mg', brand: 'Amox', store: 'HealthCare Rx', price: 80, stock: 40, distance: 1.2 },
    { id: 8, name: 'Paracetamol Syrup', brand: 'Calpol', store: 'City Pharmacy', price: 95, stock: 10, distance: 0.8 },
    { id: 9, name: 'Metformin 500mg', brand: 'Glycomet', store: 'Apollo Medicals', price: 60, stock: 0, distance: 3.5 },
    { id: 10, name: 'Omeprazole 20mg', brand: 'Omez', store: 'Wellness Pharmacy', price: 110, stock: 20, distance: 1.5 },
  ];

  // Filter medicines based on search term and filters
  const [filteredMedicines, setFilteredMedicines] = useState([]);

  useEffect(() => {
    let results = allMedicines;

    // Filter by search term
    if (searchTerm.trim()) {
      results = results.filter(medicine =>
        medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.store.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by stock availability
    if (filters.inStock) {
      results = results.filter(medicine => medicine.stock > 0);
    }

    // Filter by radius
    results = results.filter(medicine => medicine.distance <= filters.radius);

    // Sort results
    switch (filters.sortBy) {
      case 'price':
        results.sort((a, b) => a.price - b.price);
        break;
      case 'distance':
        results.sort((a, b) => a.distance - b.distance);
        break;
      case 'stock':
        results.sort((a, b) => b.stock - a.stock);
        break;
      default:
        results.sort((a, b) => a.price - b.price);
    }

    setFilteredMedicines(results);
  }, [searchTerm, filters]);

  const handleSearch = (e) => {
    e.preventDefault();
    // Search is already handled by useEffect
  };

  const handleReserve = (medicineId) => {
    alert(`Reserving medicine ID: ${medicineId}`);
    // Add reservation logic here
  };

  const handleNotify = (medicineId) => {
    alert(`You will be notified when medicine ID: ${medicineId} is back in stock`);
    // Add notification logic here
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Search Medicines</h1>
      
      {/* Search Box */}
      <form onSubmit={handleSearch} style={styles.searchForm}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by medicine name, brand, or store..."
          style={styles.searchInput}
        />
        <button type="submit" style={styles.searchButton}>
          🔍 Search
        </button>
      </form>

      {/* Search Results Summary */}
      <div style={styles.resultsSummary}>
        <p>
          {searchTerm ? `Showing results for "${searchTerm}"` : 'Showing all medicines'}
          <span style={styles.resultsCount}> ({filteredMedicines.length} found)</span>
        </p>
      </div>

      {/* Filters */}
      <div style={styles.filterSection}>
        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>
            <input
              type="checkbox"
              checked={filters.inStock}
              onChange={(e) => setFilters({...filters, inStock: e.target.checked})}
              style={styles.checkbox}
            />
            In-stock only
          </label>
        </div>

        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Sort by:</label>
          <select 
            value={filters.sortBy}
            onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
            style={styles.select}
          >
            <option value="price">Price (Low to High)</option>
            <option value="distance">Distance (Near to Far)</option>
            <option value="stock">Stock (High to Low)</option>
          </select>
        </div>

        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Radius:</label>
          <select 
            value={filters.radius}
            onChange={(e) => setFilters({...filters, radius: parseInt(e.target.value)})}
            style={styles.select}
          >
            <option value="2">Within 2 km</option>
            <option value="5">Within 5 km</option>
            <option value="10">Within 10 km</option>
            <option value="20">Within 20 km</option>
          </select>
        </div>

        <button 
          onClick={() => {
            setSearchTerm('');
            setFilters({
              inStock: false,
              sortBy: 'price',
              radius: 5,
            });
          }}
          style={styles.clearButton}
        >
          Clear All
        </button>
      </div>

      {/* Results Table */}
      {filteredMedicines.length > 0 ? (
        <div style={styles.resultsTable}>
          <div style={styles.tableHeader}>
            <div style={styles.tableCell}>Medicine</div>
            <div style={styles.tableCell}>Store</div>
            <div style={styles.tableCell}>Price</div>
            <div style={styles.tableCell}>Stock</div>
            <div style={styles.tableCell}>Distance</div>
            <div style={styles.tableCell}>Actions</div>
          </div>

          {filteredMedicines.map((medicine) => (
            <div key={medicine.id} style={styles.tableRow}>
              <div style={styles.tableCell}>
                <strong>{medicine.name}</strong>
                <div style={styles.brand}>{medicine.brand}</div>
              </div>
              <div style={styles.tableCell}>{medicine.store}</div>
              <div style={styles.tableCell}>
                <span style={styles.price}>₹{medicine.price}</span>
              </div>
              <div style={styles.tableCell}>
                {medicine.stock > 0 ? (
                  <span style={styles.inStock}>
                    ✅ {medicine.stock} units
                  </span>
                ) : (
                  <span style={styles.outOfStock}>❌ Out of stock</span>
                )}
              </div>
              <div style={styles.tableCell}>
                <span style={styles.distance}>📍 {medicine.distance} km</span>
              </div>
              <div style={styles.tableCell}>
                {medicine.stock > 0 ? (
                  <button 
                    onClick={() => handleReserve(medicine.id)}
                    style={styles.actionButton}
                  >
                    Reserve
                  </button>
                ) : (
                  <button 
                    onClick={() => handleNotify(medicine.id)}
                    style={styles.notifyButton}
                  >
                    Notify Me
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={styles.noResults}>
          <div style={styles.noResultsIcon}>🔍</div>
          <h3>No medicines found</h3>
          <p>
            {searchTerm 
              ? `No results found for "${searchTerm}". Try a different search term.`
              : 'No medicines match your filters. Try adjusting your filters.'}
          </p>
          <button 
            onClick={() => {
              setSearchTerm('');
              setFilters({
                inStock: false,
                sortBy: 'price',
                radius: 20,
              });
            }}
            style={styles.showAllButton}
          >
            Show All Medicines
          </button>
        </div>
      )}

      {/* Quick Search Suggestions */}
      {searchTerm && filteredMedicines.length > 0 && (
        <div style={styles.suggestions}>
          <h4>Related Searches:</h4>
          <div style={styles.suggestionTags}>
            {['Paracetamol', 'Tablets', 'Syrup', 'Antibiotics', 'Vitamin'].map((tag) => (
              <button
                key={tag}
                onClick={() => setSearchTerm(tag)}
                style={styles.suggestionTag}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Popular Medicines Section */}
      {!searchTerm && (
        <div style={styles.popularSection}>
          <h3>Popular Medicines</h3>
          <div style={styles.popularGrid}>
            {allMedicines.slice(0, 4).map((medicine) => (
              <div 
                key={medicine.id} 
                style={styles.popularCard}
                onClick={() => setSearchTerm(medicine.name.split(' ')[0])}
              >
                <h4>{medicine.name.split(' ')[0]}</h4>
                <p>{allMedicines.filter(m => m.name.includes(medicine.name.split(' ')[0])).length} variants available</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem 1rem',
  },
  title: {
    fontSize: '2.5rem',
    color: '#333',
    marginBottom: '1rem',
  },
  searchForm: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  searchInput: {
    flex: 1,
    padding: '1rem',
    fontSize: '1.1rem',
    border: '2px solid #ddd',
    borderRadius: '10px',
    outline: 'none',
  },
  searchButton: {
    backgroundColor: '#0ea5a4',
    color: 'white',
    border: 'none',
    padding: '0 2rem',
    borderRadius: '10px',
    fontSize: '1rem',
    cursor: 'pointer',
    minWidth: '120px',
  },
  resultsSummary: {
    backgroundColor: '#f0f9ff',
    padding: '1rem',
    borderRadius: '8px',
    marginBottom: '1.5rem',
  },
  resultsCount: {
    fontWeight: 'bold',
    color: '#0ea5a4',
  },
  filterSection: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
    display: 'flex',
    gap: '2rem',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  filterGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  filterLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '1rem',
  },
  checkbox: {
    width: '18px',
    height: '18px',
    accentColor: '#0ea5a4',
  },
  select: {
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    border: '1px solid #ddd',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  clearButton: {
    backgroundColor: '#f1f5f9',
    color: '#64748b',
    border: '1px solid #cbd5e1',
    padding: '0.5rem 1.5rem',
    borderRadius: '5px',
    cursor: 'pointer',
    marginLeft: 'auto',
  },
  resultsTable: {
    backgroundColor: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
  },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr 1fr',
    backgroundColor: '#0ea5a4',
    color: 'white',
    padding: '1rem',
    fontWeight: 'bold',
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr 1fr',
    padding: '1rem',
    borderBottom: '1px solid #eee',
    alignItems: 'center',
    transition: 'background-color 0.2s',
  },
  tableCell: {
    padding: '0.5rem',
  },
  brand: {
    fontSize: '0.9rem',
    color: '#666',
    marginTop: '0.2rem',
  },
  price: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#333',
  },
  inStock: {
    color: '#10b981',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '0.3rem',
  },
  outOfStock: {
    color: '#ef4444',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '0.3rem',
  },
  distance: {
    color: '#666',
    display: 'flex',
    alignItems: 'center',
    gap: '0.3rem',
  },
  actionButton: {
    backgroundColor: '#0ea5a4',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    cursor: 'pointer',
    width: '100%',
  },
  notifyButton: {
    backgroundColor: '#f97316',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    cursor: 'pointer',
    width: '100%',
  },
  noResults: {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '3rem',
    textAlign: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
  },
  noResultsIcon: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  showAllButton: {
    backgroundColor: '#0ea5a4',
    color: 'white',
    border: 'none',
    padding: '0.8rem 2rem',
    borderRadius: '8px',
    cursor: 'pointer',
    marginTop: '1rem',
  },
  suggestions: {
    backgroundColor: '#f8fafc',
    padding: '1.5rem',
    borderRadius: '10px',
    marginTop: '2rem',
  },
  suggestionTags: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
    marginTop: '0.5rem',
  },
  suggestionTag: {
    backgroundColor: '#e0f2fe',
    color: '#0c4a6e',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  popularSection: {
    marginTop: '3rem',
  },
  popularGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginTop: '1rem',
  },
  popularCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
};

export default Search;