
'use strict';

const express = require('express');
const router = express.Router();

const referralController = require('../controllers/referral.controller');

const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');
const { resolveCompanyContext } = require('../middlewares/companyContext.middleware');

// All referral routes require authentication
router.use(authenticateToken, resolveCompanyContext);

// PARTNER creates a referral
router.post(
    '/',
    authorizeRoles('PARTNER'),
    referralController.createReferral
);

// PARTNER retrieves their own referrals
router.get(
    '/my-referrals',
    authorizeRoles('PARTNER'),
    referralController.getPartnerReferrals
);

// ADMIN retrieves all company referrals
router.get(
    '/',
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    referralController.getAllReferrals
);

// ADMIN updates referral status
router.patch(
    '/:id/status',
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    referralController.updateReferralStatus
);

module.exports = router;
