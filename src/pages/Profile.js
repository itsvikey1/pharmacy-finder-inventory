import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: 'Vikrant thakur',
    email: 'tomarvikrant412@example.com',
    phone: '+91 7505585470',
    address: '123 Main Street, Delhi',
    storeName: 'HealthCare VT Pharmacy',
    role: 'storeOwner',
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...user });

  const handleSave = () => {
    setUser(formData);
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      navigate('/login');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
      <h1>My Profile</h1>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <button
          onClick={() => setIsEditing(!isEditing)}
          style={{
            backgroundColor: isEditing ? '#f97316' : '#0ea5a4',
            color: 'white',
            border: 'none',
            padding: '0.8rem 2rem',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          {isEditing ? 'Cancel Edit' : 'Edit Profile'}
        </button>
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: '#ef4444',
            color: 'white',
            border: 'none',
            padding: '0.8rem 2rem',
            borderRadius: '8px',
            cursor: 'pointer',
          }}
        >
          Logout
        </button>
      </div>

      <div style={{
        backgroundColor: 'white',
        borderRadius: '15px',
        padding: '2rem',
        boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
      }}>
        {/* Profile Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '100px',
            height: '100px',
            backgroundColor: '#0ea5a4',
            borderRadius: '50%',
            margin: '0 auto 1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.5rem',
            color: 'white',
          }}>
            {user.name.charAt(0)}
          </div>
          <h2>{user.name}</h2>
          <p style={{ color: '#666' }}>{user.role === 'storeOwner' ? 'Store Owner' : 'Customer'}</p>
          {user.role === 'storeOwner' && (
            <p style={{
              backgroundColor: '#dbeafe',
              color: '#1d4ed8',
              padding: '0.5rem 1rem',
              borderRadius: '20px',
              display: 'inline-block',
            }}>
              🏪 {user.storeName}
            </p>
          )}
        </div>

        {/* Profile Information */}
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Full Name</label>
            {isEditing ? (
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                }}
              />
            ) : (
              <div style={{
                padding: '0.8rem',
                backgroundColor: '#f8fafc',
                borderRadius: '5px',
              }}>
                {user.name}
              </div>
            )}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Email Address</label>
            {isEditing ? (
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                }}
              />
            ) : (
              <div style={{
                padding: '0.8rem',
                backgroundColor: '#f8fafc',
                borderRadius: '5px',
              }}>
                {user.email}
              </div>
            )}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Phone Number</label>
            {isEditing ? (
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                }}
              />
            ) : (
              <div style={{
                padding: '0.8rem',
                backgroundColor: '#f8fafc',
                borderRadius: '5px',
              }}>
                {user.phone}
              </div>
            )}
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Address</label>
            {isEditing ? (
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  minHeight: '100px',
                }}
              />
            ) : (
              <div style={{
                padding: '0.8rem',
                backgroundColor: '#f8fafc',
                borderRadius: '5px',
              }}>
                {user.address}
              </div>
            )}
          </div>

          {user.role === 'storeOwner' && (
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Store Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.storeName}
                  onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.8rem',
                    border: '1px solid #ddd',
                    borderRadius: '5px',
                  }}
                />
              ) : (
                <div style={{
                  padding: '0.8rem',
                  backgroundColor: '#f8fafc',
                  borderRadius: '5px',
                }}>
                  {user.storeName}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Save Button */}
        {isEditing && (
          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <button
              onClick={handleSave}
              style={{
                backgroundColor: '#10b981',
                color: 'white',
                border: 'none',
                padding: '1rem 3rem',
                borderRadius: '8px',
                fontSize: '1.1rem',
                cursor: 'pointer',
              }}
            >
              Save Changes
            </button>
          </div>
        )}

        {/* Statistics for Store Owners */}
        {user.role === 'storeOwner' && (
          <div style={{ marginTop: '3rem' }}>
            <h3>Store Statistics</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
              <div style={{ backgroundColor: '#f0f9ff', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#0ea5a4' }}>245</div>
                <div>Total Medicines</div>
              </div>
              <div style={{ backgroundColor: '#fef3c7', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#f59e0b' }}>12</div>
                <div>Low Stock</div>
              </div>
              <div style={{ backgroundColor: '#f0fdf4', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' }}>45</div>
                <div>Today's Orders</div>
              </div>
              <div style={{ backgroundColor: '#faf5ff', padding: '1rem', borderRadius: '8px', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#8b5cf6' }}>₹15,280</div>
                <div>Today's Revenue</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;