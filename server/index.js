const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Basic Route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to FISO Takaful API' });
});

// Routes
app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    activePolicies: 1284,
    totalContributions: 425800,
    pendingClaims: 24,
    tabarruFund: 2100000,
    growth: {
      policies: '+12%',
      contributions: '+8.4%',
      claims: '-5%',
      fund: '+15%'
    }
  });
});

app.get('/api/dashboard/charts', (req, res) => {
  res.json([
    { name: 'Jan', policies: 400, claims: 240 },
    { name: 'Feb', policies: 300, claims: 139 },
    { name: 'Mar', policies: 500, claims: 980 },
    { name: 'Apr', policies: 450, claims: 390 },
    { name: 'May', policies: 600, claims: 480 },
    { name: 'Jun', policies: 550, claims: 380 },
  ]);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
