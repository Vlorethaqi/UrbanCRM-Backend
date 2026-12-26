
'use strict';

const opportunityService = require('../services/opportunity.service');

const getAllOpportunities = async (req, res) => {
    try {
        const opportunities = await opportunityService.getAllOpportunities(
            req.user.company_id
        );

        return res.status(200).json({
            success: true,
            message: 'Opportunities retrieved successfully.',
            data: opportunities
        });
    } catch (error) {
        console.error('Get opportunities error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to retrieve opportunities.'
        });
    }
};

const getOpportunityById = async (req, res) => {
    try {
        const opportunity = await opportunityService.getOpportunityById(
            req.params.id,
            req.user.company_id
        );

        if (!opportunity) {
            return res.status(404).json({
                success: false,
                message: 'Opportunity not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Opportunity retrieved successfully.',
            data: opportunity
        });
    } catch (error) {
        console.error('Get opportunity error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to retrieve opportunity.'
        });
    }
};

const createOpportunity = async (req, res) => {
    try {
        const opportunity = await opportunityService.createOpportunity(
            req.body,
            req.user
        );

        return res.status(201).json({
            success: true,
            message: 'Opportunity created successfully.',
            data: opportunity
        });
    } catch (error) {
        console.error('Create opportunity error:', error);

        if (
            error.message === 'BUSINESS_NOT_FOUND' ||
            error.message === 'CONTACT_NOT_FOUND' ||
            error.message === 'ASSIGNEE_NOT_FOUND'
        ) {
            return res.status(404).json({
                success: false,
                message: error.message.replaceAll('_', ' ').toLowerCase() + '.'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Unable to create opportunity.'
        });
    }
};

const updateOpportunity = async (req, res) => {
    try {
        const opportunity = await opportunityService.updateOpportunity(
            req.params.id,
            req.user.company_id,
            req.body
        );

        if (!opportunity) {
            return res.status(404).json({
                success: false,
                message: 'Opportunity not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Opportunity updated successfully.',
            data: opportunity
        });
    } catch (error) {
        console.error('Update opportunity error:', error);

        if (
            error.message === 'BUSINESS_NOT_FOUND' ||
            error.message === 'CONTACT_NOT_FOUND' ||
            error.message === 'ASSIGNEE_NOT_FOUND'
        ) {
            return res.status(404).json({
                success: false,
                message: error.message.replaceAll('_', ' ').toLowerCase() + '.'
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Unable to update opportunity.'
        });
    }
};

const deleteOpportunity = async (req, res) => {
    try {
        const opportunity = await opportunityService.deleteOpportunity(
            req.params.id,
            req.user.company_id
        );

        if (!opportunity) {
            return res.status(404).json({
                success: false,
                message: 'Opportunity not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Opportunity deleted successfully.',
            data: opportunity
        });
    } catch (error) {
        console.error('Delete opportunity error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to delete opportunity.'
        });
    }
};

module.exports = {
    getAllOpportunities,
    getOpportunityById,
    createOpportunity,
    updateOpportunity,
    deleteOpportunity
};
