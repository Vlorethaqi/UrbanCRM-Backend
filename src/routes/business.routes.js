
'use strict';

const express = require('express');
const router = express.Router();

const businessController = require('../controllers/business.controller');
const businessValidator = require('../validators/business.validator');
const { authenticateToken } = require('../middlewares/auth.middleware');

// Get all businesses
router.get(
    '/',
    authenticateToken,
    businessController.getAllBusinesses
);

// Get business by ID
router.get(
    '/:id',
    authenticateToken,
    businessController.getBusinessById
);
// Create a new business
router.post(
    '/',
    authenticateToken,
    businessValidator.validateCreateBusiness,
    businessController.createBusiness
);

// Update a business
router.put(
    '/:id',
    authenticateToken,
    businessValidator.validateCreateBusiness,
    businessController.updateBusiness
);

// Delete a business
router.delete(
    '/:id',
    authenticateToken,
    businessController.deleteBusiness
);

router.delete(
    '/:id',
    authenticateToken,
    businessController.deleteBusiness
);





module.exports = router;
