
'use strict';

const express = require('express');
const router = express.Router();

const opportunityController = require('../controllers/opportunity.controller');

const { authenticateToken } = require('../middlewares/auth.middleware');

const {
    validateOpportunity,
    validateOpportunityUpdate
} = require('../validators/opportunity.validator');

// Get all opportunities
router.get(
    '/',
    authenticateToken,
    opportunityController.getAllOpportunities
);

// Get opportunity by ID
router.get(
    '/:id',
    authenticateToken,
    opportunityController.getOpportunityById
);

// Create opportunity
router.post(
    '/',
    authenticateToken,
    validateOpportunity,
    opportunityController.createOpportunity
);

// Update opportunity
router.put(
    '/:id',
    authenticateToken,
    validateOpportunityUpdate,
    opportunityController.updateOpportunity
);

// Delete opportunity
router.delete(
    '/:id',
    authenticateToken,
    opportunityController.deleteOpportunity
);

module.exports = router;
