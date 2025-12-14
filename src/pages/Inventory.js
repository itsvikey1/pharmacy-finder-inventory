import React, { useState } from 'react';

const Inventory = () => {
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Paracetamol 500mg', form: 'Tablet', strength: '500mg', mrp: 30, price: 25, stock: 50, updatedAt: '2024-01-15' },
    { id: 2, name: 'Dolo 650', form: 'Tablet', strength: '650mg', mrp: 45, price: 40, stock: 22, updatedAt: '2024-01-15' },
    { id: 3, name: 'Azithromycin 250mg', form: 'Tablet', strength: '250mg', mrp: 150, price: 120, stock: 15, updatedAt: '2024-01-14' },
    { id: 4, name: 'Vitamin C 500mg', form: 'Tablet', strength: '500mg', mrp: 200, price: 150, stock: 100, updatedAt: '2024-01-13' },
    { id: 5, name: 'Cetirizine 10mg', form: 'Tablet', strength: '10mg', mrp: 25, price: 20, stock: 30, updatedAt: '2024-01-12' },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentMedicine, setCurrentMedicine] = useState({
    name: '',
    form: 'Tablet',
    strength: '',
    mrp: '',
    price: '',
    stock: ''
  });

  const handleAddMedicine = () => {
    if (editMode) {
      // Update existing medicine
      setInventory(inventory.map(item => 
        item.id === currentMedicine.id ? currentMedicine : item
      ));
      setEditMode(false);
    } else {
      // Add new medicine
      const newMedicine = {
        ...currentMedicine,
        id: inventory.length + 1,
        updatedAt: new Date().toISOString().split('T')[0]
      };
      setInventory([...inventory, newMedicine]);
    }
    
    setShowAddForm(false);
    setCurrentMedicine({
      name: '',
      form: 'Tablet',
      strength: '',
      mrp: '',
      price: '',
      stock: ''
    });
  };

  const handleEdit = (medicine) => {
    setCurrentMedicine(medicine);
    setEditMode(true);
    setShowAddForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      setInventory(inventory.filter(item => item.id !== id));
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '2rem auto', padding: '0 1rem' }}>
      <h1>Inventory Management</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>Manage all medicines in your pharmacy</p>

      {/* Add Medicine Button */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <button
          onClick={() => {
            setShowAddForm(true);
            setEditMode(false);
            setCurrentMedicine({
              name: '',
              form: 'Tablet',
              strength: '',
              mrp: '',
              price: '',
              stock: ''
            });
          }}
          style={{
            backgroundColor: '#0ea5a4',
            color: 'white',
            border: 'none',
            padding: '0.8rem 2rem',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer',
          }}
        >
          + Add New Medicine
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          marginBottom: '2rem',
        }}>
          <h3>{editMode ? 'Edit Medicine' : 'Add New Medicine'}</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
            <div>
              <label>Medicine Name</label>
              <input
                type="text"
                value={currentMedicine.name}
                onChange={(e) => setCurrentMedicine({...currentMedicine, name: e.target.value})}
                placeholder="e.g., Paracetamol 500mg"
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  marginTop: '0.5rem',
                }}
              />
            </div>

            <div>
              <label>Form</label>
              <select
                value={currentMedicine.form}
                onChange={(e) => setCurrentMedicine({...currentMedicine, form: e.target.value})}
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  marginTop: '0.5rem',
                }}
              >
                <option value="Tablet">Tablet</option>
                <option value="Capsule">Capsule</option>
                <option value="Syrup">Syrup</option>
                <option value="Injection">Injection</option>
                <option value="Ointment">Ointment</option>
              </select>
            </div>

            <div>
              <label>Strength</label>
              <input
                type="text"
                value={currentMedicine.strength}
                onChange={(e) => setCurrentMedicine({...currentMedicine, strength: e.target.value})}
                placeholder="e.g., 500mg"
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  marginTop: '0.5rem',
                }}
              />
            </div>

            <div>
              <label>MRP</label>
              <input
                type="number"
                value={currentMedicine.mrp}
                onChange={(e) => setCurrentMedicine({...currentMedicine, mrp: e.target.value})}
                placeholder="Maximum Retail Price"
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  marginTop: '0.5rem',
                }}
              />
            </div>

            <div>
              <label>Selling Price</label>
              <input
                type="number"
                value={currentMedicine.price}
                onChange={(e) => setCurrentMedicine({...currentMedicine, price: e.target.value})}
                placeholder="Your selling price"
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  marginTop: '0.5rem',
                }}
              />
            </div>

            <div>
              <label>Stock Quantity</label>
              <input
                type="number"
                value={currentMedicine.stock}
                onChange={(e) => setCurrentMedicine({...currentMedicine, stock: e.target.value})}
                placeholder="Available units"
                style={{
                  width: '100%',
                  padding: '0.8rem',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  marginTop: '0.5rem',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button
              onClick={handleAddMedicine}
              style={{
                backgroundColor: '#10b981',
                color: 'white',
                border: 'none',
                padding: '0.8rem 2rem',
                borderRadius: '5px',
                cursor: 'pointer',
              }}
            >
              {editMode ? 'Update Medicine' : 'Add Medicine'}
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              style={{
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                padding: '0.8rem 2rem',
                borderRadius: '5px',
                cursor: 'pointer',
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Inventory Table */}
      <div style={{ backgroundColor: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr', backgroundColor: '#f8fafc', padding: '1rem', fontWeight: 'bold' }}>
          <div>Medicine Name</div>
          <div>Form/Strength</div>
          <div>MRP</div>
          <div>Price</div>
          <div>Stock</div>
          <div>Actions</div>
        </div>

        {inventory.map((item) => (
          <div key={item.id} style={{
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 1fr',
            padding: '1rem',
            borderBottom: '1px solid #eee',
            alignItems: 'center',
          }}>
            <div>
              <strong>{item.name}</strong>
            </div>
            <div>
              {item.form} / {item.strength}
            </div>
            <div>
              <span style={{ color: '#9ca3af', textDecoration: 'line-through' }}>₹{item.mrp}</span>
            </div>
            <div>
              <strong style={{ fontSize: '1.2rem' }}>₹{item.price}</strong>
            </div>
            <div>
              <span style={{
                color: item.stock < 20 ? '#f97316' : '#10b981',
                fontWeight: 'bold',
              }}>
                {item.stock} units
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={() => handleEdit(item)}
                style={{
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '3px',
                  cursor: 'pointer',
                }}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                style={{
                  backgroundColor: '#ef4444',
                  color: 'white',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  borderRadius: '3px',
                  cursor: 'pointer',
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Stock Summary */}
      <div style={{ marginTop: '2rem' }}>
        <h3>Stock Summary</h3>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <div style={{
            backgroundColor: '#10b981',
            color: 'white',
            padding: '1rem',
            borderRadius: '8px',
            flex: 1,
            textAlign: 'center',
          }}>
            <h4>Good Stock</h4>
            <p style={{ fontSize: '2rem' }}>
              {inventory.filter(item => item.stock >= 20).length}
            </p>
          </div>
          <div style={{
            backgroundColor: '#f97316',
            color: 'white',
            padding: '1rem',
            borderRadius: '8px',
            flex: 1,
            textAlign: 'center',
          }}>
            <h4>Low Stock</h4>
            <p style={{ fontSize: '2rem' }}>
              {inventory.filter(item => item.stock < 20 && item.stock > 0).length}
            </p>
          </div>
          <div style={{
            backgroundColor: '#ef4444',
            color: 'white',
            padding: '1rem',
            borderRadius: '8px',
            flex: 1,
            textAlign: 'center',
          }}>
            <h4>Out of Stock</h4>
            <p style={{ fontSize: '2rem' }}>
              {inventory.filter(item => item.stock === 0).length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inventory;