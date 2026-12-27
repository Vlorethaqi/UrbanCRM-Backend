'use strict';

const express = require('express');
const cors = require('cors');

const businessRoutes = require('./routes/business.routes');

const app = express();
const authRoutes = require('./routes/auth.routes');

const contactRoutes = require('./routes/contact.routes');

const activityRoutes = require('./routes/activity.routes');

const opportunityRoutes = require('./routes/opportunity.routes');

const dashboardRoutes = require('./routes/dashboard.routes');

const aiRoutes = require('./routes/ai.routes');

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

// API routes
app.use('/api/businesses', businessRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/opportunities', opportunityRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/ai', aiRoutes);

module.exports = app;