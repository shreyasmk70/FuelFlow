import { useState, useEffect } from 'react';
import axios from 'axios';
import StatCard from '../components/StatCard';
import Spinner from '../components/Spinner';
import './Dashboard.css';
import './PageTemplate.css';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentInvoices, setRecentInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [statsRes, invoicesRes] = await Promise.all([
        axios.get('/api/stats'),
        axios.get('/api/invoices')
      ]);
      setStats(statsRes.data);
      setRecentInvoices(invoicesRes.data.slice(0, 5));
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  if (loading) return <Spinner />;

  if (error) return (
    <div>
      <div className="page-header"><div className="page-header-left"><h1>Dashboard</h1></div></div>
      <div className="error-box">
        <span>❌ {error}</span>
        <button onClick={fetchData}>Retry</button>
      </div>
    </div>
  );

  return (
    <div id="dashboard-page">
      <div className="page-header">
        <div className="page-header-left">
          <h1>Dashboard</h1>
          <p>{today}</p>
        </div>
      </div>

      <div className="dashboard-stats">
        <StatCard icon="🏪" label="Petrol Pumps" value={stats?.petrolPumps ?? 0} color="#3b82f6" />
        <StatCard icon="👷" label="Employees" value={stats?.employees ?? 0} color="#8b5cf6" />
        <StatCard icon="🧑" label="Customers" value={stats?.customers ?? 0} color="#10b981" />
        <StatCard icon="📊" label="Sales Records" value={stats?.totalSales ?? 0} color="#f59e0b" />
        <StatCard icon="🧾" label="Invoices" value={stats?.totalInvoices ?? 0} color="#ef4444" />
        <StatCard icon="💰" label="Total Revenue" value={`₹${(stats?.totalRevenue || 0).toFixed(2)}`} color="#06b6d4" />
      </div>

      <div className="recent-section">
        <div className="recent-header">
          <h2>📋 Recent Invoices</h2>
        </div>
        {recentInvoices.length === 0 ? (
          <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No invoices found
          </div>
        ) : (
          <table className="recent-table">
            <thead>
              <tr>
                <th>Invoice No</th>
                <th>Date</th>
                <th>Payment</th>
                <th>Fuel Type</th>
                <th>Amount</th>
                <th>Total Price</th>
              </tr>
            </thead>
            <tbody>
              {recentInvoices.map(inv => (
                <tr key={inv.Invoice_No}>
                  <td><strong>{inv.Invoice_No}</strong></td>
                  <td>{inv.Date?.split('T')[0] || inv.Date}</td>
                  <td><span className="payment-badge">{inv.Payment_Type}</span></td>
                  <td>{inv.Fuel_Type || '—'}</td>
                  <td>{inv.Fuel_Amount ?? '—'}</td>
                  <td><strong>₹{inv.Total_Price?.toFixed(2) ?? '0.00'}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
