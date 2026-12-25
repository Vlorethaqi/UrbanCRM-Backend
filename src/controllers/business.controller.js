
'use strict';

const businessService = require('../services/business.service');

const getAllBusinesses = async (req, res) => {
    try {
        const businesses = await businessService.getAllBusinesses(
            req.user.company_id
        );

        res.status(200).json({
            success: true,
            message: 'Businesses retrieved successfully',
            data: businesses
        });

    } catch (error) {
        console.error('Error retrieving businesses:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to retrieve businesses'
        });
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

        res.status(200).json({
            success: true,
            message: 'Business retrieved successfully.',
            data: business
        });

    } catch (error) {
        console.error('Error retrieving business:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to retrieve business.'
        });
    }
};


const createBusiness = async (req, res) => {
    try {
        const business = await businessService.createBusiness(
            req.body,
            req.user
        );

        res.status(201).json({
            success: true,
            message: 'Business created successfully',
            data: business
        });

    } catch (error) {
        console.error('Error creating business:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to create business'
        });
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

        res.status(200).json({
            success: true,
            message: 'Business updated successfully.',
            data: business
        });

    } catch (error) {
        console.error('Error updating business:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to update business.'
        });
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

        res.status(200).json({
            success: true,
            message: 'Business deleted successfully.',
            data: business
        });

    } catch (error) {
        console.error('Error deleting business:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to delete business.'
        });
    }
};



module.exports = {
    getAllBusinesses,
    createBusiness,
    getBusinessById,
    updateBusiness,
    deleteBusiness
};
