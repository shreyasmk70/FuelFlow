const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all tankers
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Tanker ORDER BY Tanker_ID');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single tanker
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Tanker WHERE Tanker_ID = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Tanker not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create tanker
router.post('/', async (req, res) => {
  try {
    const { Tanker_ID, Capacity, pressure, Fuel_ID, Fuel_Amount, Fuel_Name, Fuel_Price, Petrolpump_No } = req.body;
    if (!Tanker_ID) {
      return res.status(400).json({ error: 'Tanker_ID is required' });
    }
    await pool.query(
      'INSERT INTO Tanker (Tanker_ID, Capacity, pressure, Fuel_ID, Fuel_Amount, Fuel_Name, Fuel_Price, Petrolpump_No) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [Tanker_ID, Capacity, pressure, Fuel_ID, Fuel_Amount, Fuel_Name, Fuel_Price, Petrolpump_No]
    );
    res.status(201).json({ message: 'Tanker created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update tanker
router.put('/:id', async (req, res) => {
  try {
    const { Capacity, pressure, Fuel_ID, Fuel_Amount, Fuel_Name, Fuel_Price, Petrolpump_No } = req.body;
    const [result] = await pool.query(
      'UPDATE Tanker SET Capacity = ?, pressure = ?, Fuel_ID = ?, Fuel_Amount = ?, Fuel_Name = ?, Fuel_Price = ?, Petrolpump_No = ? WHERE Tanker_ID = ?',
      [Capacity, pressure, Fuel_ID, Fuel_Amount, Fuel_Name, Fuel_Price, Petrolpump_No, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Tanker not found' });
    res.json({ message: 'Tanker updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE tanker
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM Tanker WHERE Tanker_ID = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Tanker not found' });
    res.json({ message: 'Tanker deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
