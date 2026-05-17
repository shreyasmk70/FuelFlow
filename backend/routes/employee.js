const express = require('express');
const router = express.Router();
const pool = require('../db');

// Helper: safely delete from a table (ignores if table doesn't exist)
async function safeDelete(conn, sql, params) {
  try {
    await conn.query(sql, params);
  } catch (err) {
    if (err.errno !== 1146) throw err;
  }
}

// GET all employees
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Employee ORDER BY Employee_ID');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single employee
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Employee WHERE Employee_ID = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Employee not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create employee
router.post('/', async (req, res) => {
  try {
    const { Employee_ID, Emp_Name, Emp_Gender, Designation, DOB, Salary, Emp_Address, Email_ID, Petrolpump_No, Manager_ID } = req.body;
    if (!Employee_ID || !Emp_Name) {
      return res.status(400).json({ error: 'Employee_ID and Emp_Name are required' });
    }
    await pool.query(
      'INSERT INTO Employee (Employee_ID, Emp_Name, Emp_Gender, Designation, DOB, Salary, Emp_Address, Email_ID, Petrolpump_No, Manager_ID) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [Employee_ID, Emp_Name, Emp_Gender, Designation, DOB || null, Salary, Emp_Address, Email_ID, Petrolpump_No, Manager_ID || null]
    );
    res.status(201).json({ message: 'Employee created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update employee
router.put('/:id', async (req, res) => {
  try {
    const { Emp_Name, Emp_Gender, Designation, DOB, Salary, Emp_Address, Email_ID, Petrolpump_No, Manager_ID } = req.body;
    const [result] = await pool.query(
      'UPDATE Employee SET Emp_Name = ?, Emp_Gender = ?, Designation = ?, DOB = ?, Salary = ?, Emp_Address = ?, Email_ID = ?, Petrolpump_No = ?, Manager_ID = ? WHERE Employee_ID = ?',
      [Emp_Name, Emp_Gender, Designation, DOB || null, Salary, Emp_Address, Email_ID, Petrolpump_No, Manager_ID || null, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Employee not found' });
    res.json({ message: 'Employee updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE employee (cascade: remove related records first)
router.delete('/:id', async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await safeDelete(conn, 'UPDATE Employee SET Manager_ID = NULL WHERE Manager_ID = ?', [req.params.id]);
    await safeDelete(conn, 'DELETE FROM Contacts WHERE Employee_ID = ?', [req.params.id]);
    await safeDelete(conn, 'DELETE FROM Serves WHERE Employee_ID = ?', [req.params.id]);
    await safeDelete(conn, 'DELETE FROM Sales_Manage WHERE Employee_ID = ?', [req.params.id]);
    const [result] = await conn.query('DELETE FROM Employee WHERE Employee_ID = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      await conn.rollback();
      return res.status(404).json({ error: 'Employee not found' });
    }
    await conn.commit();
    res.json({ message: 'Employee deleted successfully' });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

module.exports = router;
