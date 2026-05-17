const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Import routes
const petrolpumpRoutes = require('./routes/petrolpump');
const ownersRoutes = require('./routes/owners');
const tankerRoutes = require('./routes/tanker');
const employeeRoutes = require('./routes/employee');
const customerRoutes = require('./routes/customer');
const invoiceRoutes = require('./routes/invoice');
const salesRoutes = require('./routes/sales');
const statsRoutes = require('./routes/stats');
const queryRoutes = require('./routes/query');
const authRoutes = require('./routes/auth');

// Mount routes
app.use('/api/petrolpumps', petrolpumpRoutes);
app.use('/api/owners', ownersRoutes);
app.use('/api/tankers', tankerRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/query', queryRoutes);
app.use('/api/auth', authRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
