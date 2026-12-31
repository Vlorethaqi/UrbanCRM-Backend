
'use strict';

const express = require('express');
const router = express.Router();

const portalController = require('../controllers/portal.controller');

const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');
const { resolveCompanyContext } = require('../middlewares/companyContext.middleware');

// All portal routes require authentication
router.use(authenticateToken, resolveCompanyContext);

// CLIENT can only access their authorized businesses
router.get(
    '/businesses',
    authorizeRoles('CLIENT'),
    portalController.getClientBusinesses
);

// PARTNER can only access their authorized businesses
router.get(
    '/partner/businesses',
    authorizeRoles('PARTNER'),
    portalController.getPartnerBusinesses
);

module.exports = router;
