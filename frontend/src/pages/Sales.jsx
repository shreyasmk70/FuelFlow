import { useState, useEffect } from 'react';
import axios from 'axios';
import TableView from '../components/TableView';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import './PageTemplate.css';

const fields = [
  { name: 'Sales_No', label: 'Sales No', type: 'text', required: true },
  { name: 'Date', label: 'Date', type: 'date', required: true },
  { name: 'Nozzel_No', label: 'Nozzle No', type: 'number' },
  { name: 'Starting_Reading', label: 'Starting Reading', type: 'number' },
  { name: 'Ending_Reading', label: 'Ending Reading', type: 'number' },
  { name: 'Total_Sales', label: 'Total Sales', type: 'number' },
  { name: 'Sales_Amount', label: 'Sales Amount (₹)', type: 'number' },
  { name: 'Petrolpump_No', label: 'Petrol Pump No', type: 'text' },
];

const columns = ['Sales_No', 'Date', 'Nozzel_No', 'Starting_Reading', 'Ending_Reading', 'Total_Sales', 'Sales_Amount', 'Petrolpump_No'];

function Sales() {
  const { isAdmin } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const fetchRecords = async () => {
    try { setLoading(true); setError(null); const res = await axios.get('/api/sales'); setRecords(res.data); }
    catch (err) { setError(err.response?.data?.error || err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRecords(); }, []);

  const handleEdit = (record) => { setEditingRecord(record); setShowModal(true); };
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try { await axios.delete(`/api/sales/${id}`); fetchRecords(); }
    catch (err) { alert('Delete failed: ' + (err.response?.data?.error || err.message)); }
  };
  const handleSubmit = async (formData) => {
    try {
      if (editingRecord) await axios.put(`/api/sales/${editingRecord.Sales_No}`, formData);
      else await axios.post('/api/sales', formData);
      setShowModal(false); setEditingRecord(null); fetchRecords();
    } catch (err) { alert('Save failed: ' + (err.response?.data?.error || err.message)); }
  };

  return (
    <div id="sales-page">
      <div className="page-header">
        <div className="page-header-left"><h1>📊 Sales</h1><p>Track daily sales records</p></div>
        {isAdmin && <button className="btn-add" onClick={() => { setEditingRecord(null); setShowModal(true); }} id="btn-add-sale">+ Add New Sale</button>}
      </div>
      {loading && <Spinner />}
      {error && <div className="error-box"><span>❌ {error}</span><button onClick={fetchRecords}>Retry</button></div>}
      {!loading && !error && records.length === 0 && <div className="empty-state"><div className="empty-icon">📊</div><h3>No Sales Records Found</h3><p>No records found.</p></div>}
      {!loading && !error && records.length > 0 && <TableView columns={columns} data={records} onEdit={handleEdit} onDelete={handleDelete} primaryKey="Sales_No" />}
      {isAdmin && <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingRecord(null); }} onSubmit={handleSubmit} fields={fields} initialData={editingRecord} title={editingRecord ? 'Edit Sale' : 'Add New Sale'} />}
    </div>
  );
}

export default Sales;
