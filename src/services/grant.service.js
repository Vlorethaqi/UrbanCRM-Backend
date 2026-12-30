
'use strict';

const {
    Grant,
    User,
    Role,
    Notification,
    GrantChangeRequest
} = require('../../models');

const { Op } = require('sequelize');

const notificationService = require('./notification.service');


const getAllGrants = async (companyId) => {
    return await Grant.findAll({
        where: {
            company_id: companyId
        },
        order: [['created_at', 'DESC']]
    });
};


const getGrantById = async (grantId, companyId) => {
    return await Grant.findOne({
        where: {
            id: grantId,
            company_id: companyId
        }
    });
};


const createGrant = async (grantData, companyId, userId) => {
    return await Grant.create({
        ...grantData,
        company_id: companyId,
        created_by: userId
    });
};


const updateGrant = async (grantId, grantData, companyId) => {
    const grant = await getGrantById(grantId, companyId);

    if (!grant) {
        return null;
    }

    await grant.update(grantData);

    return grant;
};


const deleteGrant = async (grantId, companyId) => {
    const grant = await getGrantById(grantId, companyId);

    if (!grant) {
        return null;
    }

    const pendingRequest = await GrantChangeRequest.findOne({
        where: {
            grant_id: grantId,
            company_id: companyId,
            status: 'PENDING'
        }
    });

    if (pendingRequest) {
        const error = new Error('Review the pending employee request before deleting this grant.');
        error.statusCode = 409;
        throw error;
    }

    await grant.destroy();

    return grant;
};

const getGrantChangeRequests = async (user) => {
    const where = { company_id: user.company_id };

    if (user.role === 'EMPLOYEE') {
        where.requested_by = user.id;
    }

    return GrantChangeRequest.findAll({
        where,
        include: [
            { model: Grant, as: 'grant', required: false },
            { model: User, as: 'requester', attributes: ['id', 'first_name', 'last_name', 'email'] },
            { model: User, as: 'reviewer', attributes: ['id', 'first_name', 'last_name', 'email'], required: false }
        ],
        order: [['created_at', 'DESC']]
    });
};

const createGrantChangeRequest = async ({ user, grantId, action, requestedData, reason }) => {
    const grant = await getGrantById(grantId, user.company_id);

    if (!grant) {
        const error = new Error('Grant not found.');
        error.statusCode = 404;
        throw error;
    }

    const existingRequest = await GrantChangeRequest.findOne({
        where: { company_id: user.company_id, grant_id: grantId, status: 'PENDING' }
    });

    if (existingRequest) {
        const error = new Error('There is already a pending request for this grant.');
        error.statusCode = 409;
        throw error;
    }

    const request = await GrantChangeRequest.create({
        company_id: user.company_id,
        grant_id: grantId,
        requested_by: user.id,
        action,
        requested_data: action === 'UPDATE' ? requestedData : null,
        reason: reason.trim()
    });

    const requester = await User.findByPk(user.id, {
        attributes: ['first_name', 'last_name']
    });

    const admins = await User.findAll({
        where: { company_id: user.company_id, is_active: true },
        include: [{ model: Role, as: 'role', where: { name: { [Op.in]: ['ADMIN', 'SUPER_ADMIN'] } } }]
    });

    for (const admin of admins) {
        await notificationService.createNotification({
            companyId: user.company_id,
            userId: admin.id,
            title: 'Grant change request',
            message: `${requester?.first_name || 'An employee'} ${requester?.last_name || ''} requested to ${action.toLowerCase()} grant "${grant.title}".`,
            type: 'GRANT_REQUEST',
            relatedId: request.id
        });
    }

    return request;
};

const reviewGrantChangeRequest = async ({ requestId, companyId, reviewerId, decision }) => {
    if (!['APPROVED', 'REJECTED'].includes(decision)) {
        const error = new Error('Decision must be APPROVED or REJECTED.');
        error.statusCode = 400;
        throw error;
    }

    const request = await GrantChangeRequest.findOne({
        where: { id: requestId, company_id: companyId }
    });

    if (!request) {
        const error = new Error('Grant change request not found.');
        error.statusCode = 404;
        throw error;
    }

    if (request.status !== 'PENDING') {
        const error = new Error('This request has already been reviewed.');
        error.statusCode = 409;
        throw error;
    }

    const grant = await getGrantById(request.grant_id, companyId);

    if (decision === 'APPROVED') {
        if (!grant) {
            const error = new Error('The grant no longer exists.');
            error.statusCode = 404;
            throw error;
        }

        if (request.action === 'DELETE') {
            await grant.destroy();
        } else {
            await grant.update(request.requested_data);
        }
    }

    await request.update({
        status: decision,
        reviewed_by: reviewerId,
        reviewed_at: new Date()
    });

    await Notification.update({
        is_read: true
    }, {
        where: {
            company_id: companyId,
            type: 'GRANT_REQUEST',
            related_id: request.id
        }
    });

    await notificationService.createNotification({
        companyId,
        userId: request.requested_by,
        title: `Grant request ${decision.toLowerCase()}`,
        message: `Your request to ${request.action.toLowerCase()} grant "${grant?.title || 'grant'}" was ${decision.toLowerCase()}.`,
        type: 'GRANT_REQUEST',
        relatedId: request.id
    });

    return request;
};


// Create notifications for grants with approaching deadlines.
const createGrantDeadlineNotifications = async (
    companyId,
    daysBefore = 7
) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const deadlineLimit = new Date(today);
    deadlineLimit.setDate(deadlineLimit.getDate() + daysBefore);
    deadlineLimit.setHours(23, 59, 59, 999);

    const grants = await Grant.findAll({
        where: {
            company_id: companyId,
            status: 'OPEN',
            deadline: {
                [Op.between]: [today, deadlineLimit]
            }
        }
    });

    const users = await User.findAll({
        where: {
            company_id: companyId,
            is_active: true
        },
        include: [
            {
                model: Role,
                as: 'role',
                where: {
                    name: {
                        [Op.in]: ['SUPER_ADMIN', 'ADMIN', 'EMPLOYEE']
                    }
                }
            }
        ]
    });

    let createdCount = 0;

    for (const grant of grants) {
        for (const user of users) {
            const existingNotification = await Notification.findOne({
                where: {
                    company_id: companyId,
                    user_id: user.id,
                    type: 'GRANT',
                    related_id: grant.id,
                    title: 'Grant Deadline Approaching'
                }
            });

            if (existingNotification) {
                continue;
            }

            await notificationService.createNotification({
                companyId,
                userId: user.id,
                title: 'Grant Deadline Approaching',
                message: `The application deadline for "${grant.title}" is approaching: ${grant.deadline}.`,
                type: 'GRANT',
                relatedId: grant.id
            });

            createdCount++;
        }
    }

    return createdCount;
};


module.exports = {
    getAllGrants,
    getGrantById,
    createGrant,
    updateGrant,
    deleteGrant,
    getGrantChangeRequests,
    createGrantChangeRequest,
    reviewGrantChangeRequest,
    createGrantDeadlineNotifications
};
