import { useState, useEffect } from 'react';
import axios from 'axios';
import TableView from '../components/TableView';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import './PageTemplate.css';

const fields = [
  { name: 'Tanker_ID', label: 'Tanker ID', type: 'text', required: true },
  { name: 'Capacity', label: 'Capacity (L)', type: 'number' },
  { name: 'pressure', label: 'Pressure', type: 'number' },
  { name: 'Fuel_ID', label: 'Fuel ID', type: 'text' },
  { name: 'Fuel_Amount', label: 'Fuel Amount', type: 'number' },
  { name: 'Fuel_Name', label: 'Fuel Name', type: 'text' },
  { name: 'Fuel_Price', label: 'Fuel Price (₹)', type: 'number' },
  { name: 'Petrolpump_No', label: 'Petrol Pump No', type: 'text' },
];

const columns = ['Tanker_ID', 'Capacity', 'pressure', 'Fuel_ID', 'Fuel_Amount', 'Fuel_Name', 'Fuel_Price', 'Petrolpump_No'];

function Tankers() {
  const { isAdmin } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const fetchRecords = async () => {
    try { setLoading(true); setError(null); const res = await axios.get('/api/tankers'); setRecords(res.data); }
    catch (err) { setError(err.response?.data?.error || err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRecords(); }, []);

  const handleEdit = (record) => { setEditingRecord(record); setShowModal(true); };
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try { await axios.delete(`/api/tankers/${id}`); fetchRecords(); }
    catch (err) { alert('Delete failed: ' + (err.response?.data?.error || err.message)); }
  };
  const handleSubmit = async (formData) => {
    try {
      if (editingRecord) await axios.put(`/api/tankers/${editingRecord.Tanker_ID}`, formData);
      else await axios.post('/api/tankers', formData);
      setShowModal(false); setEditingRecord(null); fetchRecords();
    } catch (err) { alert('Save failed: ' + (err.response?.data?.error || err.message)); }
  };

  return (
    <div id="tankers-page">
      <div className="page-header">
        <div className="page-header-left"><h1>🚛 Tankers</h1><p>Manage fuel tankers</p></div>
        {isAdmin && <button className="btn-add" onClick={() => { setEditingRecord(null); setShowModal(true); }} id="btn-add-tanker">+ Add New Tanker</button>}
      </div>
      {loading && <Spinner />}
      {error && <div className="error-box"><span>❌ {error}</span><button onClick={fetchRecords}>Retry</button></div>}
      {!loading && !error && records.length === 0 && <div className="empty-state"><div className="empty-icon">🚛</div><h3>No Tankers Found</h3><p>No records found.</p></div>}
      {!loading && !error && records.length > 0 && <TableView columns={columns} data={records} onEdit={handleEdit} onDelete={handleDelete} primaryKey="Tanker_ID" />}
      {isAdmin && <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingRecord(null); }} onSubmit={handleSubmit} fields={fields} initialData={editingRecord} title={editingRecord ? 'Edit Tanker' : 'Add New Tanker'} />}
    </div>
  );
}

export default Tankers;
