
'use strict';

const express = require('express');
const router = express.Router();

const grantController = require('../controllers/grant.controller');

const {
    authenticateToken
} = require('../middlewares/auth.middleware');

const {
    authorizeRoles
} = require('../middlewares/role.middleware');

const {
    validateGrant,
    validateGrantUpdate
} = require('../validators/grant.validator');

router.get(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    grantController.getAllGrants
);

router.get(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    grantController.getGrantById
);

router.post(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    validateGrant,
    grantController.createGrant
);

router.put(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    validateGrantUpdate,
    grantController.updateGrant
);

router.delete(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    grantController.deleteGrant
);

module.exports = router;
