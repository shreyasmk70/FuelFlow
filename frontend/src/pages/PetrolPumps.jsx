import { useState, useEffect } from 'react';
import axios from 'axios';
import TableView from '../components/TableView';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import './PageTemplate.css';

const fields = [
  { name: 'Registration_No', label: 'Registration No', type: 'text', required: true },
  { name: 'Petrolpump_Name', label: 'Pump Name', type: 'text', required: true },
  { name: 'Company_Name', label: 'Company Name', type: 'text' },
  { name: 'Opening_Year', label: 'Opening Year', type: 'number' },
  { name: 'State', label: 'State', type: 'text' },
  { name: 'City', label: 'City', type: 'text', required: true },
];

const columns = ['Registration_No', 'Petrolpump_Name', 'Company_Name', 'Opening_Year', 'State', 'City'];

function PetrolPumps() {
  const { isAdmin } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const fetchRecords = async () => {
    try {
      setLoading(true); setError(null);
      const res = await axios.get('/api/petrolpumps');
      setRecords(res.data);
    } catch (err) { setError(err.response?.data?.error || err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRecords(); }, []);

  const handleEdit = (record) => { setEditingRecord(record); setShowModal(true); };
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try { await axios.delete(`/api/petrolpumps/${id}`); fetchRecords(); }
    catch (err) { alert('Delete failed: ' + (err.response?.data?.error || err.message)); }
  };
  const handleSubmit = async (formData) => {
    try {
      if (editingRecord) await axios.put(`/api/petrolpumps/${editingRecord.Registration_No}`, formData);
      else await axios.post('/api/petrolpumps', formData);
      setShowModal(false); setEditingRecord(null); fetchRecords();
    } catch (err) { alert('Save failed: ' + (err.response?.data?.error || err.message)); }
  };

  return (
    <div id="petrolpumps-page">
      <div className="page-header">
        <div className="page-header-left">
          <h1>🏪 Petrol Pumps</h1>
          <p>Manage all registered petrol pumps</p>
        </div>
        {isAdmin && (
          <button className="btn-add" onClick={() => { setEditingRecord(null); setShowModal(true); }} id="btn-add-pump">
            + Add New Pump
          </button>
        )}
      </div>
      {loading && <Spinner />}
      {error && <div className="error-box"><span>❌ {error}</span><button onClick={fetchRecords}>Retry</button></div>}
      {!loading && !error && records.length === 0 && <div className="empty-state"><div className="empty-icon">🏪</div><h3>No Petrol Pumps Found</h3><p>No records found.</p></div>}
      {!loading && !error && records.length > 0 && <TableView columns={columns} data={records} onEdit={handleEdit} onDelete={handleDelete} primaryKey="Registration_No" />}
      {isAdmin && <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingRecord(null); }} onSubmit={handleSubmit} fields={fields} initialData={editingRecord} title={editingRecord ? 'Edit Petrol Pump' : 'Add New Petrol Pump'} />}
    </div>
  );
}

export default PetrolPumps;
