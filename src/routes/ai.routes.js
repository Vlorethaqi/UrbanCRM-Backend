
'use strict';

const express = require('express');
const router = express.Router();

const aiController = require('../controllers/ai.controller');

const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');
const { authorizePermission } = require('../middlewares/permission.middleware');
const { resolveCompanyContext } = require('../middlewares/companyContext.middleware');

router.use(authenticateToken, resolveCompanyContext);

// Generate AI business summary
router.post(
    '/businesses/:businessId/summary',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('businesses', 'view'),
    aiController.generateBusinessSummary
);

module.exports = router;
