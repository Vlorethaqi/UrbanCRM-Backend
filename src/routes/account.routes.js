
'use strict';

const express = require('express');
const router = express.Router();

const accountController = require('../controllers/account.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');

// All account routes require authentication
router.use(authenticateToken);

// Create CLIENT account
router.post(
    '/clients',
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    accountController.createClient
);

// Create PARTNER account
router.post(
    '/partners',
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    accountController.createPartner
);

module.exports = router;
