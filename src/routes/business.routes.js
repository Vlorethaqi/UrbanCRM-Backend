
'use strict';

const express = require('express');
const router = express.Router();

const businessController = require('../controllers/business.controller');
const businessValidator = require('../validators/business.validator');

const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');
const { authorizePermission } = require('../middlewares/permission.middleware');
const { resolveCompanyContext } = require('../middlewares/companyContext.middleware');

router.use(authenticateToken, resolveCompanyContext);

// Get all businesses
router.get(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('businesses', 'view'),
    businessController.getAllBusinesses
);

// Get business by ID
router.get(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('businesses', 'view'),
    businessController.getBusinessById
);

// Create a new business
router.post(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('businesses', 'create'),
    businessValidator.validateCreateBusiness,
    businessController.createBusiness
);

// Update a business
router.put(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('businesses', 'update'),
    businessValidator.validateUpdateBusiness,
    businessController.updateBusiness
);

// Delete a business
router.delete(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('businesses', 'delete'),
    businessController.deleteBusiness
);

module.exports = router;
