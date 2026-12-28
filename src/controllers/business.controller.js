
'use strict';

const businessService = require('../services/business.service');

const handleBusinessError = (res, error, message) => {
    console.error(message, error);

    if (error.name === 'SequelizeUniqueConstraintError') {
        return res.status(409).json({
            success: false,
            message: 'A business with this business number already exists.'
        });
    }

    if (error.name === 'SequelizeValidationError') {
        return res.status(400).json({
            success: false,
            message: 'Database validation failed.',
            errors: error.errors.map(item => item.message)
        });
    }

    return res.status(500).json({
        success: false,
        message: 'An unexpected error occurred.'
    });
};

const getAllBusinesses = async (req, res) => {
    try {
        const result = await businessService.getAllBusinesses(
            req.user.company_id,
            req.query
        );

        return res.status(200).json({
            success: true,
            message: 'Businesses retrieved successfully.',
            data: result.businesses,
            pagination: result.pagination
        });

    } catch (error) {
        return handleBusinessError(
            res, error, 'Error retrieving businesses:'
        );
    }
};

const getBusinessById = async (req, res) => {
    try {
        const business = await businessService.getBusinessById(
            req.params.id,
            req.user.company_id
        );

        if (!business) {
            return res.status(404).json({
                success: false,
                message: 'Business not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Business retrieved successfully.',
            data: business
        });

    } catch (error) {
        return handleBusinessError(
            res, error, 'Error retrieving business:'
        );
    }
};

const createBusiness = async (req, res) => {
    try {
        const business = await businessService.createBusiness(
            req.body,
            req.user
        );

        return res.status(201).json({
            success: true,
            message: 'Business created successfully.',
            data: business
        });

    } catch (error) {
        return handleBusinessError(
            res, error, 'Error creating business:'
        );
    }
};

const updateBusiness = async (req, res) => {
    try {
        const business = await businessService.updateBusiness(
            req.params.id,
            req.user.company_id,
            req.body
        );

        if (!business) {
            return res.status(404).json({
                success: false,
                message: 'Business not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Business updated successfully.',
            data: business
        });

    } catch (error) {
        return handleBusinessError(
            res, error, 'Error updating business:'
        );
    }
};

const deleteBusiness = async (req, res) => {
    try {
        const business = await businessService.deleteBusiness(
            req.params.id,
            req.user.company_id
        );

        if (!business) {
            return res.status(404).json({
                success: false,
                message: 'Business not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Business deleted successfully.',
            data: business
        });

    } catch (error) {
        return handleBusinessError(
            res, error, 'Error deleting business:'
        );
    }
};

module.exports = {
    getAllBusinesses,
    createBusiness,
    getBusinessById,
    updateBusiness,
    deleteBusiness
};
