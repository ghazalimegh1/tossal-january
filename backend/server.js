const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
const authRoutes = require('./routes/auth');
const routeFinderRoutes = require('./routes/routeFinder');
const driverRoutes = require('./routes/driver');

app.use('/api/auth', authRoutes);
app.use('/api/routes', routeFinderRoutes);
app.use('/api/driver', driverRoutes);

// Health check route
app.get('/', (req, res) => {
    res.json({ message: 'Tossal Backend API is running' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
