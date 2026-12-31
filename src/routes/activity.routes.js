
'use strict';

const express = require('express');
const router = express.Router();

const activityController = require('../controllers/activity.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');
const { authorizePermission } = require('../middlewares/permission.middleware');
const { resolveCompanyContext } = require('../middlewares/companyContext.middleware');

const {
    validateActivity,
    validateActivityUpdate
} = require('../validators/activity.validator');

router.use(authenticateToken, resolveCompanyContext);

// Get all activities
router.get(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('activities', 'view'),
    activityController.getAllActivities
);

// Get activity by ID
router.get(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('activities', 'view'),
    activityController.getActivityById
);

// Create activity
router.post(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('activities', 'create'),
    validateActivity,
    activityController.createActivity
);

// Update activity
router.put(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('activities', 'update'),
    validateActivityUpdate,
    activityController.updateActivity
);

// Delete activity
router.delete(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('activities', 'delete'),
    activityController.deleteActivity
);

module.exports = router;
