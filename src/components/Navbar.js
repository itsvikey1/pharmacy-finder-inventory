import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ isAuthenticated = false, userRole = 'customer' }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      navigate('/login');
    }
  };

  const styles = {
    navbar: {
      backgroundColor: '#0ea5a4',
      color: 'white',
      padding: '1rem',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    },
    container: {
      maxWidth: '1200px',
      margin: '0 auto',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    logo: {
      display: 'flex',
      alignItems: 'center',
      textDecoration: 'none',
      color: 'white',
      fontWeight: 'bold',
      fontSize: '1.5rem',
    },
    logoIcon: {
      fontSize: '2rem',
      marginRight: '10px',
    },
    menu: {
      display: 'flex',
      alignItems: 'center',
      gap: '1.5rem',
    },
    menuItem: {
      color: 'white',
      textDecoration: 'none',
      fontSize: '1rem',
      padding: '0.5rem',
      borderRadius: '5px',
      transition: 'background-color 0.3s',
    },
    loginButton: {
      backgroundColor: 'white',
      color: '#0ea5a4',
      padding: '0.5rem 1.5rem',
      borderRadius: '5px',
      textDecoration: 'none',
      fontWeight: 'bold',
      border: 'none',
      cursor: 'pointer',
    },
    logoutButton: {
      backgroundColor: '#ef4444',
      color: 'white',
      padding: '0.5rem 1.5rem',
      borderRadius: '5px',
      textDecoration: 'none',
      fontWeight: 'bold',
      border: 'none',
      cursor: 'pointer',
    }
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>💊</span>
          <span>Pharmacy Finder</span>
        </Link>

        <div style={styles.menu}>
          <Link to="/" style={styles.menuItem}>Home</Link>
          <Link to="/search" style={styles.menuItem}>Search</Link>
          <Link to="/map" style={styles.menuItem}>Map</Link>
          
          {/* Show store owner menu items if authenticated as store owner */}
          {isAuthenticated && userRole === 'storeOwner' && (
            <>
              <Link to="/dashboard" style={styles.menuItem}>Dashboard</Link>
              <Link to="/inventory" style={styles.menuItem}>Inventory</Link>
              <Link to="/orders" style={styles.menuItem}>Orders</Link>
            </>
          )}
          
          {/* Show profile link if authenticated */}
          {isAuthenticated ? (
            <>
              <Link to="/profile" style={styles.menuItem}>Profile</Link>
              <button onClick={handleLogout} style={styles.logoutButton}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" style={styles.loginButton}>
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;