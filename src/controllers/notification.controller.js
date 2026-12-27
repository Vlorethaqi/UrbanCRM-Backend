
'use strict';

const notificationService = require('../services/notification.service');

const getMyNotifications = async (req, res) => {
    try {
        const notifications = await notificationService.getUserNotifications(
            req.user.id,
            req.user.company_id
        );

        return res.status(200).json({
            success: true,
            message: 'Notifications retrieved successfully.',
            data: notifications
        });
    } catch (error) {
        console.error('Get notifications error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to retrieve notifications.'
        });
    }
};

const markAsRead = async (req, res) => {
    try {
        const notification = await notificationService.markNotificationAsRead(
            req.params.id,
            req.user.id,
            req.user.company_id
        );

        if (!notification) {
            return res.status(404).json({
                success: false,
                message: 'Notification not found.'
            });
        }

        return res.status(200).json({
            success: true,
            message: 'Notification marked as read successfully.',
            data: notification
        });
    } catch (error) {
        console.error('Mark notification as read error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to mark notification as read.'
        });
    }
};

module.exports = {
    getMyNotifications,
    markAsRead
};
