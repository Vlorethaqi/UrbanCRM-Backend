
'use strict';

const {
    Referral,
    User,
    Business,
    BusinessUser
} = require('../../models');

// Create a referral by a partner
const createReferral = async ({
    partnerId,
    companyId,
    business_id,
    business_name,
    contact_name,
    contact_email,
    contact_phone,
    description
}) => {
    // Verify that the user is an active partner in this company
    const partner = await User.findOne({
        where: {
            id: partnerId,
            company_id: companyId,
            is_active: true
        },
        include: [{
            association: 'role',
            where: {
                name: 'PARTNER'
            }
        }]
    });

    if (!partner) {
        const error = new Error('Partner account not found or inactive.');
        error.statusCode = 403;
        throw error;
    }

    // If business_id is provided, verify business ownership
    if (business_id) {
        const business = await Business.findOne({
            where: {
                id: business_id,
                company_id: companyId
            }
        });

        if (!business) {
            const error = new Error('Business not found in your company.');
            error.statusCode = 404;
            throw error;
        }

        // Verify that the partner has access to this business
        const businessAccess = await BusinessUser.findOne({
            where: {
                user_id: partnerId,
                business_id: business_id
            }
        });

        if (!businessAccess) {
            const error = new Error(
                'You are not authorized to refer this business.'
            );
            error.statusCode = 403;
            throw error;
        }
    }

    // Create referral
    return Referral.create({
        company_id: companyId,
        partner_id: partnerId,
        business_id: business_id || null,
        business_name,
        contact_name,
        contact_email,
        contact_phone,
        description,
        status: 'PENDING'
    });
};

// Get all referrals belonging to a company
const getAllReferrals = async (companyId) => {
    return Referral.findAll({
        where: {
            company_id: companyId
        },
        include: [{
            model: User,
            as: 'partner',
            attributes: ['id', 'first_name', 'last_name', 'email']
        }, {
            model: Business,
            as: 'business',
            attributes: ['id', 'name', 'business_number']
        }],
        order: [['created_at', 'DESC']]
    });
};

// Get referrals created by a specific partner
const getPartnerReferrals = async (partnerId, companyId) => {
    return Referral.findAll({
        where: {
            partner_id: partnerId,
            company_id: companyId
        },
        include: [{
            model: Business,
            as: 'business',
            attributes: ['id', 'name', 'business_number']
        }],
        order: [['created_at', 'DESC']]
    });
};

// Update referral status
const updateReferralStatus = async (referralId, companyId, status) => {
    const allowedStatuses = [
        'PENDING',
        'CONTACTED',
        'CONVERTED',
        'REJECTED'
    ];

    if (!allowedStatuses.includes(status)) {
        const error = new Error('Invalid referral status.');
        error.statusCode = 400;
        throw error;
    }

    const referral = await Referral.findOne({
        where: {
            id: referralId,
            company_id: companyId
        }
    });

    if (!referral) {
        const error = new Error('Referral not found.');
        error.statusCode = 404;
        throw error;
    }

    await referral.update({ status });

    return referral;
};

module.exports = {
    createReferral,
    getAllReferrals,
    getPartnerReferrals,
    updateReferralStatus
};
