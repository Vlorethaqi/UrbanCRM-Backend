
'use strict';

const {
    Grant,
    User,
    Role,
    Notification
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

    await grant.destroy();

    return grant;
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
    createGrantDeadlineNotifications
};
