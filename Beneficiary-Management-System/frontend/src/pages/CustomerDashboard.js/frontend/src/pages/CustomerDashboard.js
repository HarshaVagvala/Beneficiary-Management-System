import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CustomerDashboard = () => {
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [formData, setFormData] = useState({
    beneficiaryName: '',
    bankName: '',
    accountNumber: '',
    maxLimit: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  const token = localStorage.getItem('token');

  const fetchBeneficiaries = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/customer/beneficiaries', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBeneficiaries(res.data);
    } catch (err) {
      console.error('Error fetching beneficiaries');
    }
  };

  useEffect(() => {
    fetchBeneficiaries();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });
    try {
      await axios.post('http://localhost:5000/api/customer/beneficiary', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage({ type: 'success', text: 'Beneficiary added successfully!' });
      setFormData({ beneficiaryName: '', bankName: '', accountNumber: '', maxLimit: '' });
      fetchBeneficiaries();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to add beneficiary.' });
    }
  };

  return (
    <div className="container">
      <h2>Customer Portal - Beneficiary Management</h2>
      <div className="grid-2">
        <div className="card">
          <h3>Add New Beneficiary</h3>
          {message.text && (
            <div className={message.type === 'success' ? 'alert-success' : 'alert-error'}>
              {message.text}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Beneficiary Name</label>
              <input 
                type="text" 
                required 
                value={formData.beneficiaryName} 
                onChange={(e) => setFormData({ ...formData, beneficiaryName: e.target.value })} 
                placeholder="John Doe"
              />
            </div>
            <div className="form-group">
              <label>Bank Name</label>
              <input 
                type="text" 
                required 
                value={formData.bankName} 
                onChange={(e) => setFormData({ ...formData, bankName: e.target.value })} 
                placeholder="State Bank of India"
              />
            </div>
            <div className="form-group">
              <label>Account Number</label>
              <input 
                type="text" 
                required 
                value={formData.accountNumber} 
                onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })} 
                placeholder="123456789012"
              />
            </div>
            <div className="form-group">
              <label>Maximum Limit (INR ₹)</label>
              <input 
                type="number" 
                required 
                value={formData.maxLimit} 
                onChange={(e) => setFormData({ ...formData, maxLimit: e.target.value })} 
                placeholder="50000"
              />
            </div>
            <button type="submit" className="btn-primary">Save Beneficiary</button>
          </form>
        </div>

        <div className="card">
          <h3>Saved Beneficiaries</h3>
          {beneficiaries.length === 0 ? (
            <p>No beneficiaries added yet.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Bank</th>
                  <th>Account No.</th>
                  <th>Max Limit (₹)</th>
                </tr>
              </thead>
              <tbody>
                {beneficiaries.map((b) => (
                  <tr key={b._id}>
                    <td>{b.beneficiaryName}</td>
                    <td>{b.bankName}</td>
                    <td>{b.accountNumber}</td>
                    <td>₹{Number(b.maxLimit).toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;