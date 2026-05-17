const express = require('express');
const router = express.Router();
const pool = require('../db');

// Helper: safely delete from a table (ignores if table doesn't exist)
async function safeDelete(conn, sql, params) {
  try {
    await conn.query(sql, params);
  } catch (err) {
    // Ignore "table doesn't exist" errors (ER_NO_SUCH_TABLE = 1146)
    if (err.errno !== 1146) throw err;
  }
}

// GET all customers
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Customer ORDER BY Customer_Code');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single customer
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Customer WHERE Customer_Code = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Customer not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create customer
router.post('/', async (req, res) => {
  try {
    const { Customer_Code, C_Name, Phone_No, Email_ID, Gender, City, Age } = req.body;
    if (!Customer_Code || !C_Name) {
      return res.status(400).json({ error: 'Customer_Code and C_Name are required' });
    }
    await pool.query(
      'INSERT INTO Customer (Customer_Code, C_Name, Phone_No, Email_ID, Gender, City, Age) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [Customer_Code, C_Name, Phone_No, Email_ID, Gender, City, Age]
    );
    res.status(201).json({ message: 'Customer created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update customer
router.put('/:id', async (req, res) => {
  try {
    const { C_Name, Phone_No, Email_ID, Gender, City, Age } = req.body;
    const [result] = await pool.query(
      'UPDATE Customer SET C_Name = ?, Phone_No = ?, Email_ID = ?, Gender = ?, City = ?, Age = ? WHERE Customer_Code = ?',
      [C_Name, Phone_No, Email_ID, Gender, City, Age, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Customer not found' });
    res.json({ message: 'Customer updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE customer (cascade: remove related records first)
router.delete('/:id', async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await safeDelete(conn, 'DELETE FROM Serves WHERE Customer_Code = ?', [req.params.id]);
    await safeDelete(conn, 'DELETE FROM Invoice WHERE Customer_Code = ?', [req.params.id]);
    const [result] = await conn.query('DELETE FROM Customer WHERE Customer_Code = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      await conn.rollback();
      return res.status(404).json({ error: 'Customer not found' });
    }
    await conn.commit();
    res.json({ message: 'Customer deleted successfully' });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

module.exports = router;
