import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [userType, setUserType] = useState('customer');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    storeName: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userType === 'storeOwner') {
      navigate('/dashboard');
    } else {
      navigate('/');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginCard}>
        {/* Role Selection */}
        <div style={styles.roleSection}>
          <h2 style={styles.loginTitle}>Welcome to Pharmacy Finder</h2>
          
          <div style={styles.roleButtons}>
            <button
              onClick={() => setUserType('customer')}
              style={{
                ...styles.roleButton,
                backgroundColor: userType === 'customer' ? 'white' : '#0ea5a4',
                color: userType === 'customer' ? '#0ea5a4' : 'white',
              }}
            >
              👤 Customer
            </button>
            
            <button
              onClick={() => setUserType('storeOwner')}
              style={{
                ...styles.roleButton,
                backgroundColor: userType === 'storeOwner' ? 'white' : '#0ea5a4',
                color: userType === 'storeOwner' ? '#0ea5a4' : 'white',
              }}
            >
              🏪 Store Owner
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={styles.form}>
          {userType === 'storeOwner' && (
            <div style={styles.formGroup}>
              <label>Store Name</label>
              <input
                type="text"
                value={formData.storeName}
                onChange={(e) => setFormData({...formData, storeName: e.target.value})}
                placeholder="Enter store name"
                style={styles.input}
              />
            </div>
          )}

          <div style={styles.formGroup}>
            <label>Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="you@example.com"
              style={styles.input}
              required
            />
          </div>

          <div style={styles.formGroup}>
            <label>Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Enter password"
              style={styles.input}
              required
            />
          </div>

          <button type="submit" style={styles.submitButton}>
            {userType === 'customer' ? 'Login as Customer' : 'Login as Store Owner'}
          </button>

          <p style={styles.signupText}>
            Don't have an account?{' '}
            <button type="button" style={styles.signupLink}>
              Sign up here
            </button>
          </p>

          {userType === 'storeOwner' && (
            <div style={styles.storeInfo}>
              <p style={styles.infoText}>
                <strong>Benefits for Store Owners:</strong>
              </p>
              <ul style={styles.benefitsList}>
                <li>Manage inventory in real-time</li>
                <li>Receive reservation requests</li>
                <li>Update stock levels</li>
                <li>View sales analytics</li>
              </ul>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: 'calc(100vh - 70px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    padding: '1rem',
  },
  loginCard: {
    backgroundColor: 'white',
    borderRadius: '15px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    maxWidth: '450px',
    width: '100%',
    overflow: 'hidden',
  },
  roleSection: {
    backgroundColor: '#0ea5a4',
    color: 'white',
    padding: '2rem',
    textAlign: 'center',
  },
  loginTitle: {
    margin: '0 0 1.5rem 0',
    fontSize: '1.8rem',
  },
  roleButtons: {
    display: 'flex',
    gap: '1rem',
  },
  roleButton: {
    flex: 1,
    padding: '1rem',
    border: '2px solid white',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  form: {
    padding: '2rem',
  },
  formGroup: {
    marginBottom: '1.5rem',
  },
  input: {
    width: '100%',
    padding: '0.8rem',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '1rem',
    marginTop: '0.5rem',
  },
  submitButton: {
    width: '100%',
    backgroundColor: '#0ea5a4',
    color: 'white',
    border: 'none',
    padding: '1rem',
    borderRadius: '8px',
    fontSize: '1.1rem',
    cursor: 'pointer',
    marginTop: '1rem',
  },
  signupText: {
    textAlign: 'center',
    marginTop: '1.5rem',
    color: '#666',
  },
  signupLink: {
    background: 'none',
    border: 'none',
    color: '#0ea5a4',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  storeInfo: {
    marginTop: '2rem',
    padding: '1rem',
    backgroundColor: '#f0f9ff',
    borderRadius: '8px',
    border: '1px solid #e0f2fe',
  },
  infoText: {
    color: '#0c4a6e',
    marginBottom: '0.5rem',
  },
  benefitsList: {
    margin: 0,
    paddingLeft: '1.5rem',
    color: '#0c4a6e',
  },
};

export default Login;