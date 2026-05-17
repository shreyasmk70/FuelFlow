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

// GET all owners
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Owners ORDER BY Owner_Name');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single owner
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Owners WHERE Owner_Name = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Owner not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create owner
router.post('/', async (req, res) => {
  try {
    const { Owner_Name, Contact_NO, DOB, Gender, Address, Partnership } = req.body;
    if (!Owner_Name) return res.status(400).json({ error: 'Owner_Name is required' });
    await pool.query(
      'INSERT INTO Owners (Owner_Name, Contact_NO, DOB, Gender, Address, Partnership) VALUES (?, ?, ?, ?, ?, ?)',
      [Owner_Name, Contact_NO, DOB || null, Gender, Address, Partnership]
    );
    res.status(201).json({ message: 'Owner created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update owner
router.put('/:id', async (req, res) => {
  try {
    const { Contact_NO, DOB, Gender, Address, Partnership } = req.body;
    const [result] = await pool.query(
      'UPDATE Owners SET Contact_NO = ?, DOB = ?, Gender = ?, Address = ?, Partnership = ? WHERE Owner_Name = ?',
      [Contact_NO, DOB || null, Gender, Address, Partnership, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Owner not found' });
    res.json({ message: 'Owner updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE owner (cascade)
router.delete('/:id', async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await safeDelete(conn, 'DELETE FROM Owns WHERE Owner_Name = ?', [req.params.id]);
    const [result] = await conn.query('DELETE FROM Owners WHERE Owner_Name = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      await conn.rollback();
      return res.status(404).json({ error: 'Owner not found' });
    }
    await conn.commit();
    res.json({ message: 'Owner deleted successfully' });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

module.exports = router;
