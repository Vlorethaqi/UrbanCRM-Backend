
'use strict';

const activityService = require('../services/activity.service');


const getAllActivities = async (req, res) => {
    try {
        const result = await activityService.getAllActivities(
            req.user.company_id,
            req.query
        );

        return res.status(200).json({
            success: true,
            message: 'Activities retrieved successfully.',
            data: result.activities,
            pagination: result.pagination
        });

    } catch (error) {
        console.error('Get activities error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to retrieve activities.'
        });
    }
};


const getActivityById = async (req, res) => {
    try {
        const activity = await activityService.getActivityById(
            req.params.id,
            req.user.company_id
        );

        if (!activity) {
            return res.status(404).json({
                success: false,
                message: 'Activity not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Activity retrieved successfully.',
            data: activity
        });

    } catch (error) {
        console.error('Get activity error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to retrieve activity.'
        });
    }
};


const createActivity = async (req, res) => {
    try {
        const activity = await activityService.createActivity(
            req.body,
            req.user
        );

        return res.status(201).json({
            success: true,
            message: 'Activity created successfully.',
            data: activity
        });

    } catch (error) {
        console.error('Create activity error:', error.message);

        if (
            error.message === 'BUSINESS_NOT_FOUND' ||
            error.message === 'CONTACT_NOT_FOUND' ||
            error.message === 'ASSIGNEE_NOT_FOUND'
        ) {
            return res.status(404).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Unable to create activity.'
        });
    }
};


const updateActivity = async (req, res) => {
    try {
        const activity = await activityService.updateActivity(
            req.params.id,
            req.user.company_id,
            req.body,
            req.user
        );

        if (!activity) {
            return res.status(404).json({
                success: false,
                message: 'Activity not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Activity updated successfully.',
            data: activity
        });

    } catch (error) {
        console.error('Update activity error:', error.message);

        if (
            error.message === 'BUSINESS_NOT_FOUND' ||
            error.message === 'CONTACT_NOT_FOUND' ||
            error.message === 'ASSIGNEE_NOT_FOUND'
        ) {
            return res.status(404).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: 'Unable to update activity.'
        });
    }
};


const deleteActivity = async (req, res) => {
    try {
        const activity = await activityService.deleteActivity(
            req.params.id,
            req.user.company_id
        );

        if (!activity) {
            return res.status(404).json({
                success: false,
                message: 'Activity not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Activity deleted successfully.',
            data: activity
        });

    } catch (error) {
        console.error('Delete activity error:', error);

        return res.status(500).json({
            success: false,
            message: 'Unable to delete activity.'
        });
    }
};


module.exports = {
    getAllActivities,
    getActivityById,
    createActivity,
    updateActivity,
    deleteActivity
};
