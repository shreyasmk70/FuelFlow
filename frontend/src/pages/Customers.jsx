import { useState, useEffect } from 'react';
import axios from 'axios';
import TableView from '../components/TableView';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import './PageTemplate.css';

const fields = [
  { name: 'Customer_Code', label: 'Customer Code', type: 'text', required: true },
  { name: 'C_Name', label: 'Name', type: 'text', required: true },
  { name: 'Phone_No', label: 'Phone No', type: 'text' },
  { name: 'Email_ID', label: 'Email', type: 'text' },
  { name: 'Gender', label: 'Gender', type: 'select', options: ['M', 'F'] },
  { name: 'City', label: 'City', type: 'text' },
  { name: 'Age', label: 'Age', type: 'number' },
];

const columns = ['Customer_Code', 'C_Name', 'Phone_No', 'Email_ID', 'Gender', 'City', 'Age'];

function Customers() {
  const { isAdmin } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const fetchRecords = async () => {
    try { setLoading(true); setError(null); const res = await axios.get('/api/customers'); setRecords(res.data); }
    catch (err) { setError(err.response?.data?.error || err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRecords(); }, []);

  const handleEdit = (record) => { setEditingRecord(record); setShowModal(true); };
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try { await axios.delete(`/api/customers/${id}`); fetchRecords(); }
    catch (err) { alert('Delete failed: ' + (err.response?.data?.error || err.message)); }
  };
  const handleSubmit = async (formData) => {
    try {
      if (editingRecord) await axios.put(`/api/customers/${editingRecord.Customer_Code}`, formData);
      else await axios.post('/api/customers', formData);
      setShowModal(false); setEditingRecord(null); fetchRecords();
    } catch (err) { alert('Save failed: ' + (err.response?.data?.error || err.message)); }
  };

  return (
    <div id="customers-page">
      <div className="page-header">
        <div className="page-header-left"><h1>🧑 Customers</h1><p>Manage customer records</p></div>
        {isAdmin && <button className="btn-add" onClick={() => { setEditingRecord(null); setShowModal(true); }} id="btn-add-customer">+ Add New Customer</button>}
      </div>
      {loading && <Spinner />}
      {error && <div className="error-box"><span>❌ {error}</span><button onClick={fetchRecords}>Retry</button></div>}
      {!loading && !error && records.length === 0 && <div className="empty-state"><div className="empty-icon">🧑</div><h3>No Customers Found</h3><p>No records found.</p></div>}
      {!loading && !error && records.length > 0 && <TableView columns={columns} data={records} onEdit={handleEdit} onDelete={handleDelete} primaryKey="Customer_Code" />}
      {isAdmin && <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingRecord(null); }} onSubmit={handleSubmit} fields={fields} initialData={editingRecord} title={editingRecord ? 'Edit Customer' : 'Add New Customer'} />}
    </div>
  );
}

export default Customers;
