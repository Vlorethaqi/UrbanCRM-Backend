
'use strict';

const express = require('express');
const router = express.Router();

const dashboardController = require('../controllers/dashboard.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');

// Get dashboard statistics
router.get('/stats', authenticateToken, dashboardController.getDashboardStats);

module.exports = router;
