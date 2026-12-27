
'use strict';

const express = require('express');
const router = express.Router();

const activityController = require('../controllers/activity.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');

const {
    validateActivity,
    validateActivityUpdate
} = require('../validators/activity.validator');

// Get all activities
router.get(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    activityController.getAllActivities
);

// Get activity by ID
router.get(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    activityController.getActivityById
);

// Create activity
router.post(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    validateActivity,
    activityController.createActivity
);

// Update activity
router.put(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    validateActivityUpdate,
    activityController.updateActivity
);

// Delete activity
router.delete(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    activityController.deleteActivity
);

module.exports = router;
