import React, { useState } from 'react';

const Dashboard = () => {
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Paracetamol 500mg', mrp: 30, price: 25, stock: 50 },
    { id: 2, name: 'Dolo 650', mrp: 45, price: 40, stock: 22 },
    { id: 3, name: 'Azithromycin 250mg', mrp: 150, price: 120, stock: 15 },
    { id: 4, name: 'Vitamin C 500mg', mrp: 200, price: 150, stock: 100 },
  ]);

  const [orders] = useState([
    { id: 1, customer: 'Rajesh Kumar', medicine: 'Paracetamol 500mg', qty: 2, status: 'Pending' },
    { id: 2, customer: 'Priya Sharma', medicine: 'Azithromycin 250mg', qty: 1, status: 'Completed' },
  ]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Store Dashboard</h1>
      <p style={styles.subtitle}>Welcome back, HealthCare Rx Pharmacy</p>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <h3>Total Medicines</h3>
          <p style={styles.statNumber}>{inventory.length}</p>
          <p style={styles.statLabel}>SKUs in inventory</p>
        </div>
        <div style={{...styles.statCard, backgroundColor: '#fef3c7'}}>
          <h3>Low Stock</h3>
          <p style={{...styles.statNumber, color: '#f59e0b'}}>3</p>
          <p style={styles.statLabel}>Need reordering</p>
        </div>
        <div style={{...styles.statCard, backgroundColor: '#dbeafe'}}>
          <h3>Today's Orders</h3>
          <p style={{...styles.statNumber, color: '#3b82f6'}}>12</p>
          <p style={styles.statLabel}>Reservations</p>
        </div>
        <div style={{...styles.statCard, backgroundColor: '#dcfce7'}}>
          <h3>Revenue</h3>
          <p style={{...styles.statNumber, color: '#10b981'}}>₹5,280</p>
          <p style={styles.statLabel}>Today's total</p>
        </div>
      </div>

      {/* Inventory Management */}
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2>Inventory Management</h2>
          <button style={styles.addButton}>+ Add Medicine</button>
        </div>
        
        <div style={styles.tableContainer}>
          <div style={styles.tableHeader}>
            <div style={styles.tableCell}>Medicine</div>
            <div style={styles.tableCell}>MRP</div>
            <div style={styles.tableCell}>Price</div>
            <div style={styles.tableCell}>Stock</div>
            <div style={styles.tableCell}>Actions</div>
          </div>

          {inventory.map((item) => (
            <div key={item.id} style={styles.tableRow}>
              <div style={styles.tableCell}>
                <strong>{item.name}</strong>
              </div>
              <div style={styles.tableCell}>
                <span style={styles.mrp}>₹{item.mrp}</span>
              </div>
              <div style={styles.tableCell}>
                <span style={styles.price}>₹{item.price}</span>
              </div>
              <div style={styles.tableCell}>
                <span style={item.stock < 25 ? styles.lowStock : styles.normalStock}>
                  {item.stock} units
                </span>
              </div>
              <div style={styles.tableCell}>
                <button style={styles.editButton}>Edit</button>
                <button style={styles.deleteButton}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div style={styles.section}>
        <h2>Recent Orders</h2>
        <div style={styles.ordersGrid}>
          {orders.map((order) => (
            <div key={order.id} style={styles.orderCard}>
              <div style={styles.orderHeader}>
                <h4>Order #{order.id}</h4>
                <span style={order.status === 'Completed' ? styles.completed : styles.pending}>
                  {order.status}
                </span>
              </div>
              <p><strong>Customer:</strong> {order.customer}</p>
              <p><strong>Medicine:</strong> {order.medicine}</p>
              <p><strong>Quantity:</strong> {order.qty}</p>
              <div style={styles.orderActions}>
                {order.status === 'Pending' && (
                  <>
                    <button style={styles.acceptButton}>Accept</button>
                    <button style={styles.rejectButton}>Reject</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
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
    marginBottom: '0.5rem',
  },
  subtitle: {
    color: '#666',
    fontSize: '1.2rem',
    marginBottom: '2rem',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '3rem',
  },
  statCard: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  statNumber: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    margin: '0.5rem 0',
    color: '#0ea5a4',
  },
  statLabel: {
    color: '#666',
    fontSize: '0.9rem',
  },
  section: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  addButton: {
    backgroundColor: '#0ea5a4',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1.5rem',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  tableContainer: {
    overflowX: 'auto',
  },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '3fr 1fr 1fr 1fr 1fr',
    backgroundColor: '#f8fafc',
    padding: '1rem',
    fontWeight: 'bold',
    borderBottom: '2px solid #e5e7eb',
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '3fr 1fr 1fr 1fr 1fr',
    padding: '1rem',
    borderBottom: '1px solid #e5e7eb',
    alignItems: 'center',
  },
  tableCell: {
    padding: '0.5rem',
  },
  mrp: {
    color: '#9ca3af',
    textDecoration: 'line-through',
  },
  price: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#333',
  },
  lowStock: {
    color: '#f97316',
    fontWeight: 'bold',
  },
  normalStock: {
    color: '#10b981',
    fontWeight: 'bold',
  },
  editButton: {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '0.3rem 0.8rem',
    borderRadius: '3px',
    marginRight: '0.5rem',
    cursor: 'pointer',
  },
  deleteButton: {
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    padding: '0.3rem 0.8rem',
    borderRadius: '3px',
    cursor: 'pointer',
  },
  ordersGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem',
  },
  orderCard: {
    backgroundColor: '#f8fafc',
    padding: '1.5rem',
    borderRadius: '8px',
    border: '1px solid #e5e7eb',
  },
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  completed: {
    color: '#10b981',
    fontWeight: 'bold',
  },
  pending: {
    color: '#f59e0b',
    fontWeight: 'bold',
  },
  orderActions: {
    marginTop: '1rem',
    display: 'flex',
    gap: '0.5rem',
  },
  acceptButton: {
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  rejectButton: {
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default Dashboard;