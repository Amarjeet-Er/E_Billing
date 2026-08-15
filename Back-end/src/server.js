const express = require('express');
const { connectDB, sequelize } = require('./loaders/postgres'); 
const cors = require('cors');
require('dotenv').config();

const app = express();

// --------------------
// Body parser - must be BEFORE routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --------------------
// CORS
app.use(cors({
  origin: 'http://localhost:4200', // Angular dev URL
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  credentials: true
}));

// --------------------
// Routes
const routes = require('./routes');
app.use('/api', routes);

// --------------------
// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

// --------------------
// Start server
const PORT = process.env.PORT || 3000;

connectDB().then(async () => {
  try {
    await sequelize.sync({ alter: false });
    console.log('Database synced successfully.');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error('Sync error:', error);
  }
});
