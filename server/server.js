require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const incidentRoutes = require('./routes/incidentRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'CloudPulse API is running'
  });
});

// Incident API routes
app.use('/api/incidents', incidentRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found.'
  });
});

// Central error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect MongoDB and start server
async function startServer() {
  try {
    if (!process.env.MONGO_URI) {
      console.error('MONGO_URI is missing.');
      process.exit(1);
    }

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 30000
    });

    console.log('MongoDB connected successfully');

    app.listen(PORT, () => {
      console.log(
        `CloudPulse API listening on http://localhost:${PORT}`
      );
    });

  } catch (error) {
    console.error('MongoDB connection failed.');
    console.error('Error type:', error.name);
    console.error('Error code:', error.code || 'N/A');
    console.error('Database status:', error.reason?.type || 'N/A');

    process.exit(1);
  }
}

startServer();