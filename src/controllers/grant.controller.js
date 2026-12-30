
'use strict';

const grantService = require('../services/grant.service');

const getAllGrants = async (req, res) => {
    try {
        const grants = await grantService.getAllGrants(
            req.user.company_id
        );

        return res.status(200).json({
            success: true,
            message: 'Grants retrieved successfully.',
            data: grants
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve grants.',
            error: error.message
        });
    }
};

const getGrantById = async (req, res) => {
    try {
        const grant = await grantService.getGrantById(
            req.params.id,
            req.user.company_id
        );

        if (!grant) {
            return res.status(404).json({
                success: false,
                message: 'Grant not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Grant retrieved successfully.',
            data: grant
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve grant.',
            error: error.message
        });
    }
};

const createGrant = async (req, res) => {
    try {
        const grant = await grantService.createGrant(
            req.body,
            req.user.company_id,
            req.user.id
        );

        return res.status(201).json({
            success: true,
            message: 'Grant created successfully.',
            data: grant
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to create grant.',
            error: error.message
        });
    }
};

const updateGrant = async (req, res) => {
    try {
        const grant = await grantService.updateGrant(
            req.params.id,
            req.body,
            req.user.company_id
        );

        if (!grant) {
            return res.status(404).json({
                success: false,
                message: 'Grant not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Grant updated successfully.',
            data: grant
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Failed to update grant.',
            error: error.message
        });
    }
};

const deleteGrant = async (req, res) => {
    try {
        const grant = await grantService.deleteGrant(
            req.params.id,
            req.user.company_id
        );

        if (!grant) {
            return res.status(404).json({
                success: false,
                message: 'Grant not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Grant deleted successfully.'
        });
    } catch (error) {
        if (error.statusCode) {
            return res.status(error.statusCode).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Failed to delete grant.',
            error: error.message
        });
    }
};

const getGrantChangeRequests = async (req, res) => {
    try {
        const requests = await grantService.getGrantChangeRequests(req.user);

        return res.status(200).json({
            success: true,
            message: 'Grant change requests retrieved successfully.',
            data: requests
        });
    } catch (error) {
        console.error('Get grant change requests error:', error);
        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve grant change requests.'
        });
    }
};

const createGrantChangeRequest = async (req, res) => {
    try {
        const request = await grantService.createGrantChangeRequest({
            user: req.user,
            grantId: req.params.id,
            action: req.body.action,
            requestedData: req.body.data,
            reason: req.body.reason
        });

        return res.status(201).json({
            success: true,
            message: 'Grant change request sent to the administrators.',
            data: request
        });
    } catch (error) {
        console.error('Create grant change request error:', error);
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : 'Failed to create grant change request.'
        });
    }
};

const reviewGrantChangeRequest = async (req, res) => {
    try {
        const request = await grantService.reviewGrantChangeRequest({
            requestId: req.params.requestId,
            companyId: req.user.company_id,
            reviewerId: req.user.id,
            decision: req.body.decision
        });

        return res.status(200).json({
            success: true,
            message: `Grant request ${request.status.toLowerCase()}.`,
            data: request
        });
    } catch (error) {
        console.error('Review grant change request error:', error);
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : 'Failed to review grant change request.'
        });
    }
};

module.exports = {
    getAllGrants,
    getGrantById,
    createGrant,
    updateGrant,
    deleteGrant,
    getGrantChangeRequests,
    createGrantChangeRequest,
    reviewGrantChangeRequest
};
