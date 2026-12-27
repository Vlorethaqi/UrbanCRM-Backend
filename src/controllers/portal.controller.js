
'use strict';

const portalService = require('../services/portal.service');

// Get businesses accessible by a client
const getClientBusinesses = async (req, res) => {
    try {
        const businesses = await portalService.getClientBusinesses(
            req.user.id,
            req.user.company_id
        );

        return res.status(200).json({
            success: true,
            message: 'Client businesses retrieved successfully.',
            data: businesses
        });
    } catch (error) {
        console.error('Get client businesses error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve client businesses.'
        });
    }
};

// Get businesses accessible by a partner
const getPartnerBusinesses = async (req, res) => {
    try {
        const businesses = await portalService.getPartnerBusinesses(
            req.user.id,
            req.user.company_id
        );

        return res.status(200).json({
            success: true,
            message: 'Partner businesses retrieved successfully.',
            data: businesses
        });
    } catch (error) {
        console.error('Get partner businesses error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve partner businesses.'
        });
    }
};

module.exports = {
    getClientBusinesses,
    getPartnerBusinesses
};
