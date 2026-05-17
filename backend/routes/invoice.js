const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET all invoices
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Invoice ORDER BY Date DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single invoice
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Invoice WHERE Invoice_No = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Invoice not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create invoice
router.post('/', async (req, res) => {
  try {
    const { Invoice_No, Date, Payment_Type, Fuel_Amount, Fuel_Type, Discount, Total_Price, Customer_Code } = req.body;
    if (!Invoice_No || !Date || !Payment_Type || Total_Price === undefined) {
      return res.status(400).json({ error: 'Invoice_No, Date, Payment_Type, and Total_Price are required' });
    }
    await pool.query(
      'INSERT INTO Invoice (Invoice_No, Date, Payment_Type, Fuel_Amount, Fuel_Type, Discount, Total_Price, Customer_Code) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [Invoice_No, Date, Payment_Type, Fuel_Amount, Fuel_Type, Discount, Total_Price, Customer_Code]
    );
    res.status(201).json({ message: 'Invoice created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update invoice
router.put('/:id', async (req, res) => {
  try {
    const { Date, Payment_Type, Fuel_Amount, Fuel_Type, Discount, Total_Price, Customer_Code } = req.body;
    const [result] = await pool.query(
      'UPDATE Invoice SET Date = ?, Payment_Type = ?, Fuel_Amount = ?, Fuel_Type = ?, Discount = ?, Total_Price = ?, Customer_Code = ? WHERE Invoice_No = ?',
      [Date, Payment_Type, Fuel_Amount, Fuel_Type, Discount, Total_Price, Customer_Code, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Invoice not found' });
    res.json({ message: 'Invoice updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE invoice
router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM Invoice WHERE Invoice_No = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Invoice not found' });
    res.json({ message: 'Invoice deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
