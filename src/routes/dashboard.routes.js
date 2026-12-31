
'use strict';

const express = require('express');
const router = express.Router();

const dashboardController = require('../controllers/dashboard.controller');

const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');
const { authorizePermission } = require('../middlewares/permission.middleware');
const { resolveCompanyContext } = require('../middlewares/companyContext.middleware');

router.use(authenticateToken, resolveCompanyContext);

// Get dashboard statistics
router.get(
    '/stats',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('dashboard', 'view'),
    dashboardController.getDashboardStats
);

module.exports = router;
