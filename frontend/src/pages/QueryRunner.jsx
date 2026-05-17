import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import './PageTemplate.css';

const presets = [
  { label: 'All Pumps', sql: 'SELECT * FROM PetrolPump' },
  { label: 'Top Earners', sql: 'SELECT Emp_Name, Salary FROM Employee ORDER BY Salary DESC' },
  { label: 'Customer Invoices', sql: 'SELECT c.C_Name, i.Total_Price, i.Date FROM Customer c JOIN Invoice i ON c.Customer_Code = i.Customer_Code' },
  { label: 'Sales Summary', sql: 'SELECT Petrolpump_No, SUM(Sales_Amount) as Total FROM Sales GROUP BY Petrolpump_No' },
];

function QueryRunner() {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [sql, setSql] = useState('');
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isAdmin) {
    return (
      <div id="query-runner-page">
        <div className="page-header"><div className="page-header-left"><h1>💻 SQL Query Runner</h1></div></div>
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
          <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Admin Access Required</h3>
          <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>You need to be logged in as an admin to use the SQL Query Runner.</p>
          <button onClick={() => navigate('/admin-login')} style={{ background: 'var(--primary)', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: 8, fontWeight: 500, fontSize: 14, cursor: 'pointer' }}>🔑 Login as Admin</button>
        </div>
      </div>
    );
  }

  const runQuery = async () => {
    if (!sql.trim()) return;
    try {
      setLoading(true);
      setError(null);
      setResults(null);
      const res = await axios.post('/api/query', { sql });
      setResults(res.data);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSql('');
    setResults(null);
    setError(null);
  };

  return (
    <div id="query-runner-page">
      <div className="page-header">
        <div className="page-header-left">
          <h1>💻 SQL Query Runner</h1>
          <p>Execute custom SELECT queries on your database</p>
        </div>
      </div>

      <div style={{
        background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 8,
        padding: '12px 16px', marginBottom: 20, fontSize: 14, color: '#92400e'
      }}>
        ⚠️ Only SELECT queries are allowed for security reasons.
      </div>

      <textarea
        id="sql-input"
        value={sql}
        onChange={e => setSql(e.target.value)}
        placeholder={'Enter your SELECT query here...\nExample: SELECT * FROM Employee WHERE Salary > 30000'}
        style={{
          width: '100%', height: 140, padding: '14px 16px', borderRadius: 8,
          border: '1px solid var(--border)', fontFamily: "'Courier New', monospace",
          fontSize: 14, resize: 'vertical', outline: 'none', marginBottom: 16,
          background: '#ffffff', color: 'var(--text)', lineHeight: 1.5
        }}
      />

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 24 }}>
        <button
          onClick={runQuery}
          disabled={loading || !sql.trim()}
          id="btn-run-query"
          style={{
            background: 'var(--primary)', color: '#fff', border: 'none',
            padding: '10px 20px', borderRadius: 8, fontWeight: 500, fontSize: 14,
            opacity: loading || !sql.trim() ? 0.6 : 1
          }}
        >
          {loading ? '⏳ Running...' : '▶️ Run Query'}
        </button>
        <button
          onClick={handleClear}
          id="btn-clear-query"
          style={{
            background: '#e2e8f0', color: 'var(--text)', border: 'none',
            padding: '10px 20px', borderRadius: 8, fontWeight: 500, fontSize: 14
          }}
        >
          Clear
        </button>
        <div style={{ width: 1, background: '#e2e8f0', margin: '0 4px' }} />
        {presets.map(p => (
          <button
            key={p.label}
            onClick={() => setSql(p.sql)}
            style={{
              background: '#f1f5f9', color: 'var(--text)', border: '1px solid var(--border)',
              padding: '8px 14px', borderRadius: 6, fontSize: 13, fontWeight: 500,
              transition: 'background 0.15s'
            }}
            onMouseEnter={e => e.target.style.background = '#e2e8f0'}
            onMouseLeave={e => e.target.style.background = '#f1f5f9'}
          >
            {p.label}
          </button>
        ))}
      </div>

      {loading && <Spinner />}

      {error && (
        <div style={{
          background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8,
          padding: '14px 18px', color: '#dc2626', fontSize: 14, marginBottom: 16
        }}>
          ❌ {error}
        </div>
      )}

      {results && (
        <div>
          <div style={{
            background: 'var(--card-bg)', borderRadius: 12, boxShadow: 'var(--shadow)',
            border: '1px solid var(--border)', overflow: 'hidden'
          }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {results.columns.map(col => (
                      <th key={col} style={{
                        background: '#f1f5f9', padding: '12px 16px', textAlign: 'left',
                        fontWeight: 600, fontSize: 12, textTransform: 'uppercase',
                        letterSpacing: '0.05em', color: 'var(--text-muted)',
                        borderBottom: '1px solid var(--border)', whiteSpace: 'nowrap'
                      }}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.rows.map((row, i) => (
                    <tr key={i} style={{ transition: 'background 0.1s' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#f8fafc'}
                      onMouseLeave={e => e.currentTarget.style.background = ''}
                    >
                      {results.columns.map(col => (
                        <td key={col} style={{
                          padding: '12px 16px', borderBottom: '1px solid var(--border)',
                          fontSize: 14, whiteSpace: 'nowrap'
                        }}>{row[col] ?? '—'}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{
              padding: '12px 16px', fontSize: 13, color: 'var(--text-muted)',
              borderTop: '1px solid var(--border)', background: '#fafbfc'
            }}>
              Showing {results.rowCount} row{results.rowCount !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default QueryRunner;
