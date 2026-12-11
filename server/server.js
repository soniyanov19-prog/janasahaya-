const express = require('express');
const cors = require('cors');
const path = require('path');

const schemesRouter = require('./routes/schemes');
const authRouter = require('./routes/auth');
const applicationsRouter = require('./routes/applications');
const notificationsRouter = require('./routes/notifications');
const chatbotRouter = require('./routes/chatbot');
const statsRouter = require('./routes/stats');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger for development
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString().split('T')[1].slice(0, 8)}] ${req.method} ${req.url}`);
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    portal: 'JanaSahay – Smart Government Schemes Discovery Portal',
    timestamp: new Date().toISOString(),
    statesCovered: ['Karnataka', 'Kerala', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'Puducherry', 'Central']
  });
});

// API Routes
app.use('/api/schemes', schemesRouter);
app.use('/api/auth', authRouter);
app.use('/api/applications', applicationsRouter);
app.use('/api/notifications', notificationsRouter);
app.use('/api/chatbot', chatbotRouter);
app.use('/api/stats', statsRouter);

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({ success: false, message: 'API endpoint not found.' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Internal Server Error:', err.stack);
  res.status(500).json({ success: false, message: 'An internal server error occurred.' });
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 JanaSahay Backend Server running on http://localhost:${PORT}`);
  console.log(`🏛️  Serving schemes for Karnataka, Kerala, Tamil Nadu, AP, Telangana & Central`);
  console.log(`🔗 API Health: http://localhost:${PORT}/api/health`);
  console.log(`=======================================================`);
});
