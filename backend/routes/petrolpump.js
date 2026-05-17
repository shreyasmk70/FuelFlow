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

// GET all petrol pumps
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM PetrolPump ORDER BY Registration_No');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single petrol pump
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM PetrolPump WHERE Registration_No = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Petrol pump not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create petrol pump
router.post('/', async (req, res) => {
  try {
    const { Registration_No, Petrolpump_Name, Company_Name, Opening_Year, State, City } = req.body;
    if (!Registration_No || !Petrolpump_Name || !City) {
      return res.status(400).json({ error: 'Registration_No, Petrolpump_Name, and City are required' });
    }
    await pool.query(
      'INSERT INTO PetrolPump (Registration_No, Petrolpump_Name, Company_Name, Opening_Year, State, City) VALUES (?, ?, ?, ?, ?, ?)',
      [Registration_No, Petrolpump_Name, Company_Name, Opening_Year, State, City]
    );
    res.status(201).json({ message: 'Petrol pump created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update petrol pump
router.put('/:id', async (req, res) => {
  try {
    const { Petrolpump_Name, Company_Name, Opening_Year, State, City } = req.body;
    const [result] = await pool.query(
      'UPDATE PetrolPump SET Petrolpump_Name = ?, Company_Name = ?, Opening_Year = ?, State = ?, City = ? WHERE Registration_No = ?',
      [Petrolpump_Name, Company_Name, Opening_Year, State, City, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Petrol pump not found' });
    res.json({ message: 'Petrol pump updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE petrol pump (cascade: remove related records first)
router.delete('/:id', async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await safeDelete(conn, 'DELETE FROM Owns WHERE Registration_No = ?', [req.params.id]);
    await safeDelete(conn, 'DELETE SM FROM Sales_Manage SM INNER JOIN Sales S ON SM.Sales_No = S.Sales_No AND SM.Date = S.Date WHERE S.Petrolpump_No = ?', [req.params.id]);
    await safeDelete(conn, 'DELETE FROM Sales WHERE Petrolpump_No = ?', [req.params.id]);
    await safeDelete(conn, 'DELETE FROM Tanker WHERE Petrolpump_No = ?', [req.params.id]);
    await safeDelete(conn, 'DELETE C FROM Contacts C INNER JOIN Employee E ON C.Employee_ID = E.Employee_ID WHERE E.Petrolpump_No = ?', [req.params.id]);
    await safeDelete(conn, 'DELETE S FROM Serves S INNER JOIN Employee E ON S.Employee_ID = E.Employee_ID WHERE E.Petrolpump_No = ?', [req.params.id]);
    await safeDelete(conn, 'UPDATE Employee SET Manager_ID = NULL WHERE Petrolpump_No = ?', [req.params.id]);
    await safeDelete(conn, 'DELETE FROM Employee WHERE Petrolpump_No = ?', [req.params.id]);
    const [result] = await conn.query('DELETE FROM PetrolPump WHERE Registration_No = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      await conn.rollback();
      return res.status(404).json({ error: 'Petrol pump not found' });
    }
    await conn.commit();
    res.json({ message: 'Petrol pump and all related records deleted successfully' });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
});

module.exports = router;
