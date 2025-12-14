import React, { useState } from 'react';

const Orders = () => {
  const [orders, setOrders] = useState([
    { id: 1, customer: 'Rajesh Kumar', medicine: 'Paracetamol 500mg', quantity: 2, price: 50, status: 'pending', date: '2024-01-15 10:30 AM' },
    { id: 2, customer: 'Priya Sharma', medicine: 'Azithromycin 250mg', quantity: 1, price: 120, status: 'completed', date: '2024-01-14 02:45 PM' },
    { id: 3, customer: 'Amit Patel', medicine: 'Vitamin C 500mg', quantity: 3, price: 150, status: 'pending', date: '2024-01-15 11:15 AM' },
    { id: 4, customer: 'Sneha Reddy', medicine: 'Cetirizine 10mg', quantity: 5, price: 100, status: 'processing', date: '2024-01-13 04:20 PM' },
    { id: 5, customer: 'Ravi Verma', medicine: 'Dolo 650', quantity: 2, price: 80, status: 'cancelled', date: '2024-01-12 09:45 AM' },
  ]);

  const updateOrderStatus = (id, newStatus) => {
    setOrders(orders.map(order => 
      order.id === id ? { ...order, status: newStatus } : order
    ));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return '#f59e0b';
      case 'processing': return '#3b82f6';
      case 'completed': return '#10b981';
      case 'cancelled': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '2rem auto', padding: '0 1rem' }}>
      <h1>Orders Management</h1>
      <p style={{ color: '#666', marginBottom: '2rem' }}>View and manage customer orders</p>

      {/* Order Filters */}
      <div style={{
        backgroundColor: 'white',
        padding: '1rem',
        borderRadius: '10px',
        marginBottom: '2rem',
        display: 'flex',
        gap: '2rem',
        flexWrap: 'wrap',
      }}>
        <button
          onClick={() => setOrders([...orders])}
          style={{
            backgroundColor: '#0ea5a4',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          All Orders
        </button>
        <button
          onClick={() => setOrders(orders.filter(o => o.status === 'pending'))}
          style={{
            backgroundColor: '#f59e0b',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          Pending
        </button>
        <button
          onClick={() => setOrders(orders.filter(o => o.status === 'processing'))}
          style={{
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          Processing
        </button>
        <button
          onClick={() => setOrders(orders.filter(o => o.status === 'completed'))}
          style={{
            backgroundColor: '#10b981',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '5px',
            cursor: 'pointer',
          }}
        >
          Completed
        </button>
      </div>

      {/* Orders Table */}
      <div style={{ backgroundColor: 'white', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '0.5fr 2fr 2fr 1fr 1fr 1.5fr 2fr', backgroundColor: '#f8fafc', padding: '1rem', fontWeight: 'bold' }}>
          <div>Order ID</div>
          <div>Customer</div>
          <div>Medicine</div>
          <div>Qty</div>
          <div>Amount</div>
          <div>Status</div>
          <div>Actions</div>
        </div>

        {orders.map((order) => (
          <div key={order.id} style={{
            display: 'grid',
            gridTemplateColumns: '0.5fr 2fr 2fr 1fr 1fr 1.5fr 2fr',
            padding: '1rem',
            borderBottom: '1px solid #eee',
            alignItems: 'center',
          }}>
            <div>
              <strong>#{order.id}</strong>
            </div>
            <div>
              <strong>{order.customer}</strong>
              <div style={{ fontSize: '0.9rem', color: '#666' }}>{order.date}</div>
            </div>
            <div>
              {order.medicine}
            </div>
            <div>
              {order.quantity}
            </div>
            <div>
              <strong>₹{order.price}</strong>
            </div>
            <div>
              <span style={{
                backgroundColor: getStatusColor(order.status) + '20',
                color: getStatusColor(order.status),
                padding: '0.3rem 0.8rem',
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: 'bold',
              }}>
                {order.status.toUpperCase()}
              </span>
            </div>
            <div>
              {order.status === 'pending' && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => updateOrderStatus(order.id, 'processing')}
                    style={{
                      backgroundColor: '#3b82f6',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '5px',
                      cursor: 'pointer',
                    }}
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => updateOrderStatus(order.id, 'cancelled')}
                    style={{
                      backgroundColor: '#ef4444',
                      color: 'white',
                      border: 'none',
                      padding: '0.5rem 1rem',
                      borderRadius: '5px',
                      cursor: 'pointer',
                    }}
                  >
                    Reject
                  </button>
                </div>
              )}
              {order.status === 'processing' && (
                <button
                  onClick={() => updateOrderStatus(order.id, 'completed')}
                  style={{
                    backgroundColor: '#10b981',
                    color: 'white',
                    border: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '5px',
                    cursor: 'pointer',
                  }}
                >
                  Mark as Completed
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Orders Summary */}
      <div style={{ marginTop: '2rem' }}>
        <h3>Orders Summary</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
          <div style={{
            backgroundColor: '#f8fafc',
            padding: '1.5rem',
            borderRadius: '10px',
            textAlign: 'center',
          }}>
            <h4>Total Orders</h4>
            <p style={{ fontSize: '2rem', color: '#0ea5a4' }}>{orders.length}</p>
          </div>
          <div style={{
            backgroundColor: '#fef3c7',
            padding: '1.5rem',
            borderRadius: '10px',
            textAlign: 'center',
          }}>
            <h4>Pending Orders</h4>
            <p style={{ fontSize: '2rem', color: '#f59e0b' }}>
              {orders.filter(o => o.status === 'pending').length}
            </p>
          </div>
          <div style={{
            backgroundColor: '#dbeafe',
            padding: '1.5rem',
            borderRadius: '10px',
            textAlign: 'center',
          }}>
            <h4>Processing Orders</h4>
            <p style={{ fontSize: '2rem', color: '#3b82f6' }}>
              {orders.filter(o => o.status === 'processing').length}
            </p>
          </div>
          <div style={{
            backgroundColor: '#dcfce7',
            padding: '1.5rem',
            borderRadius: '10px',
            textAlign: 'center',
          }}>
            <h4>Total Revenue</h4>
            <p style={{ fontSize: '2rem', color: '#10b981' }}>
              ₹{orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;