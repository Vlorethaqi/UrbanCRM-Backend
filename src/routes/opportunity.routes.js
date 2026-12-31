
'use strict';

const express = require('express');
const router = express.Router();

const opportunityController = require('../controllers/opportunity.controller');

const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');
const { authorizePermission } = require('../middlewares/permission.middleware');
const { resolveCompanyContext } = require('../middlewares/companyContext.middleware');

const {
    validateOpportunity,
    validateOpportunityUpdate
} = require('../validators/opportunity.validator');

router.use(authenticateToken, resolveCompanyContext);

// Get all opportunities
router.get(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('opportunities', 'view'),
    opportunityController.getAllOpportunities
);

// Get opportunity by ID
router.get(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('opportunities', 'view'),
    opportunityController.getOpportunityById
);

// Create opportunity
router.post(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('opportunities', 'create'),
    validateOpportunity,
    opportunityController.createOpportunity
);

// Update opportunity
router.put(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('opportunities', 'update'),
    validateOpportunityUpdate,
    opportunityController.updateOpportunity
);

// Delete opportunity
router.delete(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('opportunities', 'delete'),
    opportunityController.deleteOpportunity
);

module.exports = router;
