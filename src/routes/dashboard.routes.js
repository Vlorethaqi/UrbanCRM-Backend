
'use strict';

const express = require('express');
const router = express.Router();

const dashboardController = require('../controllers/dashboard.controller');

const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');

// Get dashboard statistics
router.get(
    '/stats',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    dashboardController.getDashboardStats
);

module.exports = router;
