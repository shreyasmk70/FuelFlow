import { useState, useEffect } from 'react';
import axios from 'axios';
import TableView from '../components/TableView';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import './PageTemplate.css';

const fields = [
  { name: 'Employee_ID', label: 'Employee ID', type: 'text', required: true },
  { name: 'Emp_Name', label: 'Name', type: 'text', required: true },
  { name: 'Emp_Gender', label: 'Gender', type: 'select', options: ['M', 'F'] },
  { name: 'Designation', label: 'Designation', type: 'text' },
  { name: 'DOB', label: 'Date of Birth', type: 'date' },
  { name: 'Salary', label: 'Salary (₹)', type: 'number' },
  { name: 'Emp_Address', label: 'Address', type: 'text' },
  { name: 'Email_ID', label: 'Email', type: 'text' },
  { name: 'Petrolpump_No', label: 'Petrol Pump No', type: 'text' },
  { name: 'Manager_ID', label: 'Manager ID', type: 'text' },
];

const columns = ['Employee_ID', 'Emp_Name', 'Emp_Gender', 'Designation', 'DOB', 'Salary', 'Email_ID', 'Petrolpump_No', 'Manager_ID'];

function Employees() {
  const { isAdmin } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const fetchRecords = async () => {
    try { setLoading(true); setError(null); const res = await axios.get('/api/employees'); setRecords(res.data); }
    catch (err) { setError(err.response?.data?.error || err.message); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRecords(); }, []);

  const handleEdit = (record) => { setEditingRecord(record); setShowModal(true); };
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try { await axios.delete(`/api/employees/${id}`); fetchRecords(); }
    catch (err) { alert('Delete failed: ' + (err.response?.data?.error || err.message)); }
  };
  const handleSubmit = async (formData) => {
    try {
      if (editingRecord) await axios.put(`/api/employees/${editingRecord.Employee_ID}`, formData);
      else await axios.post('/api/employees', formData);
      setShowModal(false); setEditingRecord(null); fetchRecords();
    } catch (err) { alert('Save failed: ' + (err.response?.data?.error || err.message)); }
  };

  return (
    <div id="employees-page">
      <div className="page-header">
        <div className="page-header-left"><h1>👷 Employees</h1><p>Manage pump employees</p></div>
        {isAdmin && <button className="btn-add" onClick={() => { setEditingRecord(null); setShowModal(true); }} id="btn-add-employee">+ Add New Employee</button>}
      </div>
      {loading && <Spinner />}
      {error && <div className="error-box"><span>❌ {error}</span><button onClick={fetchRecords}>Retry</button></div>}
      {!loading && !error && records.length === 0 && <div className="empty-state"><div className="empty-icon">👷</div><h3>No Employees Found</h3><p>No records found.</p></div>}
      {!loading && !error && records.length > 0 && <TableView columns={columns} data={records} onEdit={handleEdit} onDelete={handleDelete} primaryKey="Employee_ID" />}
      {isAdmin && <Modal isOpen={showModal} onClose={() => { setShowModal(false); setEditingRecord(null); }} onSubmit={handleSubmit} fields={fields} initialData={editingRecord} title={editingRecord ? 'Edit Employee' : 'Add New Employee'} />}
    </div>
  );
}

export default Employees;
