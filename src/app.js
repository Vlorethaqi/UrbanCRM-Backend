'use strict';

const express = require('express');
const cors = require('cors');
const app = express();

const businessRoutes = require('./routes/business.routes');

const authRoutes = require('./routes/auth.routes');

const contactRoutes = require('./routes/contact.routes');

const activityRoutes = require('./routes/activity.routes');

const opportunityRoutes = require('./routes/opportunity.routes');

const dashboardRoutes = require('./routes/dashboard.routes');

const aiRoutes = require('./routes/ai.routes');

const grantRoutes = require('./routes/grant.routes');

const accountRoutes = require('./routes/account.routes');

const portalRoutes = require('./routes/portal.routes');

const referralRoutes = require('./routes/referral.routes');

const notificationRoutes = require('./routes/notification.routes');

const companyRoutes = require('./routes/company.routes');

const errorHandler = require('./middlewares/error.middleware');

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
app.use('/api/grants', grantRoutes);
app.use('/api/accounts', accountRoutes);
app.use('/api/portal', portalRoutes);
app.use('/api/referrals', referralRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/companies', companyRoutes);

// Handle unknown API routes
app.use((req, res, next) => {
    const error = new Error(`Route ${req.method} ${req.originalUrl} not found.`);
    error.statusCode = 404;
    next(error);
});

// Global error handler
app.use(errorHandler);

module.exports = app;
