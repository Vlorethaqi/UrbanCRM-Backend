
'use strict';

const referralService = require('../services/referral.service');

// Partner creates a referral
const createReferral = async (req, res) => {
    try {
        const referral = await referralService.createReferral({
            ...req.body,
            partnerId: req.user.id,
            companyId: req.user.company_id
        });

        return res.status(201).json({
            success: true,
            message: 'Referral created successfully.',
            data: referral
        });
    } catch (error) {
        console.error('Create referral error:', error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : 'Failed to create referral.'
        });
    }
};

// ADMIN retrieves all company referrals
const getAllReferrals = async (req, res) => {
    try {
        const referrals = await referralService.getAllReferrals(
            req.user.company_id
        );

        return res.status(200).json({
            success: true,
            message: 'Referrals retrieved successfully.',
            data: referrals
        });
    } catch (error) {
        console.error('Get referrals error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve referrals.'
        });
    }
};

// PARTNER retrieves their own referrals
const getPartnerReferrals = async (req, res) => {
    try {
        const referrals = await referralService.getPartnerReferrals(
            req.user.id,
            req.user.company_id
        );

        return res.status(200).json({
            success: true,
            message: 'Partner referrals retrieved successfully.',
            data: referrals
        });
    } catch (error) {
        console.error('Get partner referrals error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve partner referrals.'
        });
    }
};

// ADMIN updates referral status
const updateReferralStatus = async (req, res) => {
    try {
        const referral = await referralService.updateReferralStatus(
            req.params.id,
            req.user.company_id,
            req.body.status
        );

        return res.status(200).json({
            success: true,
            message: 'Referral status updated successfully.',
            data: referral
        });
    } catch (error) {
        console.error('Update referral status error:', error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : 'Failed to update referral status.'
        });
    }
};

module.exports = {
    createReferral,
    getAllReferrals,
    getPartnerReferrals,
    updateReferralStatus
};
