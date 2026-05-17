import { useState, useEffect } from 'react';
import axios from 'axios';
import TableView from '../components/TableView';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import './PageTemplate.css';

const fields = [
  { name: 'Owner_Name', label: 'Owner Name', type: 'text', required: true },
  { name: 'Contact_NO', label: 'Contact No', type: 'text' },
  { name: 'DOB', label: 'Date of Birth', type: 'date' },
  { name: 'Gender', label: 'Gender', type: 'select', options: ['M', 'F'] },
  { name: 'Address', label: 'Address', type: 'text' },
  { name: 'Partnership', label: 'Partnership %', type: 'number' },
];

const columns = ['Owner_Name', 'Contact_NO', 'DOB', 'Gender', 'Address', 'Partnership'];

function Owners() {
  const { isAdmin } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const fetchRecords = async () => {
    try { setLoading(true); setError(null); const res = await axios.get('/api/owners'); setRecords(res.data); }
    catch (err) { setError(err.response?.data?.error || err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRecords(); }, []);

  const handleEdit = (record) => { setEditingRecord(record); setShowModal(true); };
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try { await axios.delete(`/api/owners/${id}`); fetchRecords(); }
    catch (err) { alert('Delete failed: ' + (err.response?.data?.error || err.message)); }
  };
  const handleSubmit = async (formData) => {
    try {
      if (editingRecord) await axios.put(`/api/owners/${editingRecord.Owner_Name}`, formData);
      else await axios.post('/api/owners', formData);
      setShowModal(false); setEditingRecord(null); fetchRecords();
    } catch (err) { alert('Save failed: ' + (err.response?.data?.error || err.message)); }
  };

  return (
    <div id="owners-page">
      <div className="page-header">
        <div className="page-header-left"><h1>👤 Owners</h1><p>Manage petrol pump owners</p></div>
        {isAdmin && <button className="btn-add" onClick={() => { setEditingRecord(null); setShowModal(true); }} id="btn-add-owner">+ Add New Owner</button>}
      </div>
      {loading && <Spinner />}
      {error && <div className="error-box"><span>❌ {error}</span><button onClick={fetchRecords}>Retry</button></div>}
      {!loading && !error && records.length === 0 && <div className="empty-state"><div className="empty-icon">👤</div><h3>No Owners Found</h3><p>No records found.</p></div>}
      {!loading && !error && records.length > 0 && <TableView columns={columns} data={records} onEdit={handleEdit} onDelete={handleDelete} primaryKey="Owner_Name" />}
      {isAdmin && <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingRecord(null); }} onSubmit={handleSubmit} fields={fields} initialData={editingRecord} title={editingRecord ? 'Edit Owner' : 'Add New Owner'} />}
    </div>
  );
}

export default Owners;
