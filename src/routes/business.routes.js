
'use strict';

const express = require('express');
const router = express.Router();

const businessController = require('../controllers/business.controller');
const businessValidator = require('../validators/business.validator');

const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');

// Get all businesses
router.get(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    businessController.getAllBusinesses
);

// Get business by ID
router.get(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    businessController.getBusinessById
);

// Create a new business
router.post(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    businessValidator.validateCreateBusiness,
    businessController.createBusiness
);

// Update a business
router.put(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    businessValidator.validateUpdateBusiness,
    businessController.updateBusiness
);

// Delete a business
router.delete(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    businessController.deleteBusiness
);

module.exports = router;
