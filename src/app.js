const express = require('express');
const app = express();

// Middleware to read JSON
app.use(express.json());

// Routes
const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('API is running');
});

module.exports = app;

