'use strict';

const express = require('express');
const cors = require('cors');

const businessRoutes = require('./routes/business.routes');

const app = express();
const authRoutes = require('./routes/auth.routes');

// Global middlewares
app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Urban CRM API is running!'
    });
});

// Business routes
app.use('/api/businesses', businessRoutes);
// Authentication routes
app.use('/api/auth', authRoutes);

module.exports = app;