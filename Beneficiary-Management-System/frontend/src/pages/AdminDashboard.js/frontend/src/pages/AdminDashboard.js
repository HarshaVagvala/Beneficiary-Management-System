import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [customers, setCustomers] = useState([]);
  const [stats, setStats] = useState({ totalCustomers: 0, totalBeneficiaries: 0 });
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const custRes = await axios.get('http://localhost:5000/api/admin/customers', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCustomers(custRes.data);

        const statsRes = await axios.get('http://localhost:5000/api/admin/stats', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStats(statsRes.data);
      } catch (err) {
        console.error('Error loading administrator data');
      }
    };
    fetchAdminData();
  }, [token]);

  return (
    <div className="container">
      <h2>Administrator Overview & Governance</h2>
      
      <div className="grid-2" style={{ marginBottom: '2rem' }}>
        <div className="card" style={{ textAlign: 'center', background: '#003366', color: 'white' }}>
          <h4>Total Registered Customers</h4>
          <h1>{stats.totalCustomers}</h1>
        </div>
        <div className="card" style={{ textAlign: 'center', background: '#28a745', color: 'white' }}>
          <h4>Total System Beneficiaries</h4>
          <h1>{stats.totalBeneficiaries}</h1>
        </div>
      </div>

      <div className="card">
        <h3>Customer Details Directory</h3>
        <p style={{ fontSize: '0.88rem', color: '#666', marginBottom: '1rem' }}>
          <em>🔒 Security Protocol Active: Passwords and auth credentials are strictly excluded from administrative view.</em>
        </p>
        {customers.length === 0 ? (
          <p>No customers found in database.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Full Name</th>
                <th>Email Address</th>
                <th>Role</th>
                <th>Registration Date</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c._id}>
                  <td><code>{c._id}</code></td>
                  <td>{c.name}</td>
                  <td>{c.email}</td>
                  <td><span style={{ background: '#e2e8f0', padding: '2px 8px', borderRadius: '4px' }}>{c.role}</span></td>
                  <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;