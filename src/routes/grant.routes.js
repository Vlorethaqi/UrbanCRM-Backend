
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
const { authorizePermission } = require('../middlewares/permission.middleware');
const { resolveCompanyContext } = require('../middlewares/companyContext.middleware');

const {
    validateGrant,
    validateGrantUpdate,
    validateGrantChangeRequest
} = require('../validators/grant.validator');

router.use(authenticateToken, resolveCompanyContext);

router.get(
    '/requests',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('grants', 'view'),
    grantController.getGrantChangeRequests
);

router.patch(
    '/requests/:requestId/review',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    grantController.reviewGrantChangeRequest
);

router.get(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('grants', 'view'),
    grantController.getAllGrants
);

router.post(
    '/:id/requests',
    authenticateToken,
    authorizeRoles('EMPLOYEE'),
    authorizePermission('grants', 'view'),
    validateGrantChangeRequest,
    grantController.createGrantChangeRequest
);

router.get(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('grants', 'view'),
    grantController.getGrantById
);

router.post(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('grants', 'create'),
    validateGrant,
    grantController.createGrant
);

router.put(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('grants', 'update'),
    validateGrantUpdate,
    grantController.updateGrant
);

router.delete(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('grants', 'delete'),
    grantController.deleteGrant
);

module.exports = router;
