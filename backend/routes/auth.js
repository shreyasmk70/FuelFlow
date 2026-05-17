const express = require('express');
const router = express.Router();
const pool = require('../db');

// Initialize admin_users table and seed credentials on first load
const initAdminTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(100) NOT NULL
      )
    `);
    // Insert the admin credentials if not already present
    await pool.query(
      'INSERT IGNORE INTO admin_users (email, password) VALUES (?, ?)',
      ['abcd@gmail.com', '1234']
    );
    console.log('✅ Admin table initialized');
  } catch (err) {
    console.error('❌ Failed to initialize admin table:', err.message);
  }
};

// Run initialization
initAdminTable();

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    const [rows] = await pool.query(
      'SELECT * FROM admin_users WHERE email = ? AND password = ?',
      [email, password]
    );
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    res.json({ success: true, message: 'Login successful', admin: { email: rows[0].email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
