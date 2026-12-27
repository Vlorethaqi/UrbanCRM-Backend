
'use strict';

const { Notification } = require('../../models');

const createNotification = async ({
    companyId,
    userId,
    title,
    message,
    type,
    relatedId = null
}) => {
    return await Notification.create({
        company_id: companyId,
        user_id: userId,
        title,
        message,
        type,
        related_id: relatedId
    });
};

const getUserNotifications = async (userId, companyId) => {
    return await Notification.findAll({
        where: {
            user_id: userId,
            company_id: companyId
        },
        order: [['created_at', 'DESC']]
    });
};

const markNotificationAsRead = async (notificationId, userId, companyId) => {
    const notification = await Notification.findOne({
        where: {
            id: notificationId,
            user_id: userId,
            company_id: companyId
        }
    });

    if (!notification) {
        return null;
    }

    if (!notification.is_read) {
        await notification.update({ is_read: true });
    }

    return notification;
};

module.exports = {
    createNotification,
    getUserNotifications,
    markNotificationAsRead
};
