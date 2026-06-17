require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Store Rating Platform API' });
});

// Auth Routes
app.use('/api/auth', require('./routes/authRoutes'));

// Admin Routes
app.use('/api/admin', require('./routes/adminRoutes'));

// User Routes
app.use('/api/stores', require('./routes/storeRoutes'));

// Store Owner Routes
app.use('/api/store-owner', require('./routes/ownerRoutes'));

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected successfully.');
    
    // Sync models in development (optional, since we have migrations)
    if (process.env.NODE_ENV === 'development') {
      // await sequelize.sync(); 
    }

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

startServer();
