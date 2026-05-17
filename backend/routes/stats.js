const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  try {
    const [[pumps]] = await pool.query('SELECT COUNT(*) as count FROM PetrolPump');
    const [[employees]] = await pool.query('SELECT COUNT(*) as count FROM Employee');
    const [[customers]] = await pool.query('SELECT COUNT(*) as count FROM Customer');
    const [[sales]] = await pool.query('SELECT COUNT(*) as count FROM Sales');
    const [[invoices]] = await pool.query('SELECT COUNT(*) as count FROM Invoice');
    const [[revenue]] = await pool.query('SELECT COALESCE(SUM(Total_Price), 0) as total FROM Invoice');

    res.json({
      petrolPumps: pumps.count,
      employees: employees.count,
      customers: customers.count,
      totalSales: sales.count,
      totalInvoices: invoices.count,
      totalRevenue: revenue.total
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
