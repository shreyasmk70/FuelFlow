import { useState, useEffect } from 'react';
import axios from 'axios';
import TableView from '../components/TableView';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import './PageTemplate.css';

const fields = [
  { name: 'Invoice_No', label: 'Invoice No', type: 'text', required: true },
  { name: 'Date', label: 'Date', type: 'date', required: true },
  { name: 'Payment_Type', label: 'Payment Type', type: 'select', options: ['Cash', 'UPI', 'Credit Card', 'Debit Card'] },
  { name: 'Fuel_Amount', label: 'Fuel Amount', type: 'number' },
  { name: 'Fuel_Type', label: 'Fuel Type', type: 'text' },
  { name: 'Discount', label: 'Discount (%)', type: 'number' },
  { name: 'Total_Price', label: 'Total Price (₹)', type: 'number', required: true },
  { name: 'Customer_Code', label: 'Customer Code', type: 'text' },
];

const columns = ['Invoice_No', 'Date', 'Payment_Type', 'Fuel_Amount', 'Fuel_Type', 'Discount', 'Total_Price', 'Customer_Code'];

function Invoices() {
  const { isAdmin } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const fetchRecords = async () => {
    try { setLoading(true); setError(null); const res = await axios.get('/api/invoices'); setRecords(res.data); }
    catch (err) { setError(err.response?.data?.error || err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRecords(); }, []);

  const handleEdit = (record) => { setEditingRecord(record); setShowModal(true); };
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try { await axios.delete(`/api/invoices/${id}`); fetchRecords(); }
    catch (err) { alert('Delete failed: ' + (err.response?.data?.error || err.message)); }
  };
  const handleSubmit = async (formData) => {
    try {
      if (editingRecord) await axios.put(`/api/invoices/${editingRecord.Invoice_No}`, formData);
      else await axios.post('/api/invoices', formData);
      setShowModal(false); setEditingRecord(null); fetchRecords();
    } catch (err) { alert('Save failed: ' + (err.response?.data?.error || err.message)); }
  };

  return (
    <div id="invoices-page">
      <div className="page-header">
        <div className="page-header-left"><h1>🧾 Invoices</h1><p>Manage invoices and billing</p></div>
        {isAdmin && <button className="btn-add" onClick={() => { setEditingRecord(null); setShowModal(true); }} id="btn-add-invoice">+ Add New Invoice</button>}
      </div>
      {loading && <Spinner />}
      {error && <div className="error-box"><span>❌ {error}</span><button onClick={fetchRecords}>Retry</button></div>}
      {!loading && !error && records.length === 0 && <div className="empty-state"><div className="empty-icon">🧾</div><h3>No Invoices Found</h3><p>No records found.</p></div>}
      {!loading && !error && records.length > 0 && <TableView columns={columns} data={records} onEdit={handleEdit} onDelete={handleDelete} primaryKey="Invoice_No" />}
      {isAdmin && <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingRecord(null); }} onSubmit={handleSubmit} fields={fields} initialData={editingRecord} title={editingRecord ? 'Edit Invoice' : 'Add New Invoice'} />}
    </div>
  );
}

export default Invoices;
