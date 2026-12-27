
'use strict';

const accountService = require('../services/account.service');

const createClient = async (req, res) => {
    try {
        const account = await accountService.createClient({
            ...req.body,
            companyId: req.user.company_id,
            createdBy: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: 'Client account created successfully.',
            data: account
        });
    } catch (error) {
        console.error('Create client error:', error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : 'Failed to create client account.'
        });
    }
};

const createPartner = async (req, res) => {
    try {
        const account = await accountService.createPartner({
            ...req.body,
            companyId: req.user.company_id,
            createdBy: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: 'Partner account created successfully.',
            data: account
        });
    } catch (error) {
        console.error('Create partner error:', error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : 'Failed to create partner account.'
        });
    }
};

module.exports = {
    createClient,
    createPartner
};
