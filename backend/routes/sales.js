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

// GET all sales
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Sales ORDER BY Date DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single sale by Sales_No
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM Sales WHERE Sales_No = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Sales record not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create sale
router.post('/', async (req, res) => {
  try {
    const { Sales_No, Date, Nozzel_No, Starting_Reading, Ending_Reading, Total_Sales, Sales_Amount, Petrolpump_No } = req.body;
    if (!Sales_No || !Date) {
      return res.status(400).json({ error: 'Sales_No and Date are required' });
    }
    await pool.query(
      'INSERT INTO Sales (Sales_No, Date, Nozzel_No, Starting_Reading, Ending_Reading, Total_Sales, Sales_Amount, Petrolpump_No) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [Sales_No, Date, Nozzel_No, Starting_Reading, Ending_Reading, Total_Sales, Sales_Amount, Petrolpump_No]
    );
    res.status(201).json({ message: 'Sales record created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update sale
router.put('/:id', async (req, res) => {
  try {
    const { Date, Nozzel_No, Starting_Reading, Ending_Reading, Total_Sales, Sales_Amount, Petrolpump_No } = req.body;
    const [result] = await pool.query(
      'UPDATE Sales SET Nozzel_No = ?, Starting_Reading = ?, Ending_Reading = ?, Total_Sales = ?, Sales_Amount = ?, Petrolpump_No = ? WHERE Sales_No = ? AND Date = ?',
      [Nozzel_No, Starting_Reading, Ending_Reading, Total_Sales, Sales_Amount, Petrolpump_No, req.params.id, Date]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Sales record not found' });
    res.json({ message: 'Sales record updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE sale (cascade: remove from Sales_Manage first)
router.delete('/:id', async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await safeDelete(conn, 'DELETE FROM Sales_Manage WHERE Sales_No = ?', [req.params.id]);
    const [result] = await conn.query('DELETE FROM Sales WHERE Sales_No = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      await conn.rollback();
      return res.status(404).json({ error: 'Sales record not found' });
    }
    await conn.commit();
    res.json({ message: 'Sales record deleted successfully' });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

module.exports = router;
