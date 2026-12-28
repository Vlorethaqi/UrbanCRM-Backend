
'use strict';

const {
    Activity,
    Business,
    Contact,
    User
} = require('../../models');

const { Op } = require('sequelize');
const notificationService = require('./notification.service');


const getAllActivities = async (companyId, filters = {}) => {
    const where = {
        company_id: companyId
    };

    const page = Math.max(1, parseInt(filters.page, 10) || 1);

    const limit = Math.min(
        100,
        Math.max(1, parseInt(filters.limit, 10) || 10)
    );

    const offset = (page - 1) * limit;

    // Search by title or description
    if (
        filters.search &&
        typeof filters.search === 'string' &&
        filters.search.trim()
    ) {
        const searchValue = `%${filters.search.trim()}%`;

        where[Op.or] = [
            {
                title: {
                    [Op.iLike]: searchValue
                }
            },
            {
                description: {
                    [Op.iLike]: searchValue
                }
            }
        ];
    }

    // Filter by business
    if (filters.business_id !== undefined) {
        where.business_id = filters.business_id;
    }

    // Filter by contact
    if (filters.contact_id !== undefined) {
        where.contact_id = filters.contact_id;
    }

    // Filter by activity type
    if (filters.type !== undefined) {
        where.type = filters.type.toUpperCase();
    }

    // Filter by status
    if (filters.status !== undefined) {
        where.status = filters.status.toUpperCase();
    }

    const { count, rows } = await Activity.findAndCountAll({
        where,
        include: [
            {
                model: Business,
                as: 'business'
            },
            {
                model: Contact,
                as: 'contact'
            },
            {
                model: User,
                as: 'assignee',
                attributes: [
                    'id',
                    'first_name',
                    'last_name',
                    'email'
                ]
            }
        ],
        order: [['created_at', 'DESC']],
        limit,
        offset,
        distinct: true
    });

    return {
        activities: rows,
        pagination: {
            totalItems: count,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
            pageSize: limit,
            hasNextPage: page * limit < count,
            hasPreviousPage: page > 1
        }
    };
};


const getActivityById = async (activityId, companyId) => {
    return await Activity.findOne({
        where: {
            id: activityId,
            company_id: companyId
        },
        include: [
            {
                model: Business,
                as: 'business'
            },
            {
                model: Contact,
                as: 'contact'
            },
            {
                model: User,
                as: 'assignee',
                attributes: [
                    'id',
                    'first_name',
                    'last_name',
                    'email'
                ]
            }
        ]
    });
};


const createActivity = async (activityData, user) => {
    const business = await Business.findOne({
        where: {
            id: activityData.business_id,
            company_id: user.company_id
        }
    });

    if (!business) {
        throw new Error('BUSINESS_NOT_FOUND');
    }

    if (activityData.contact_id) {
        const contact = await Contact.findOne({
            where: {
                id: activityData.contact_id,
                business_id: business.id
            }
        });

        if (!contact) {
            throw new Error('CONTACT_NOT_FOUND');
        }
    }

    if (activityData.assigned_to) {
        const assignee = await User.findOne({
            where: {
                id: activityData.assigned_to,
                company_id: user.company_id
            }
        });

        if (!assignee) {
            throw new Error('ASSIGNEE_NOT_FOUND');
        }
    }

    const isTask = activityData.type === 'TASK';

    const activity = await Activity.create({
        company_id: user.company_id,
        business_id: activityData.business_id,
        contact_id: activityData.contact_id || null,
        assigned_to: activityData.assigned_to || null,
        created_by: user.id,
        type: activityData.type,
        title: activityData.title,
        description: activityData.description || null,
        due_date: activityData.due_date || null,
        occurred_at: activityData.occurred_at || (
            isTask ? null : new Date()
        ),
        status: activityData.status || (
            isTask ? 'PENDING' : 'COMPLETED'
        )
    });

    const recipientId = activityData.assigned_to || user.id;

    await notificationService.createNotification({
        companyId: user.company_id,
        userId: recipientId,
        title: isTask
            ? 'New Task Assigned'
            : 'New Activity Created',
        message: isTask
            ? `A new task "${activity.title}" has been assigned to you.`
            : `A new activity "${activity.title}" has been created.`,
        type: isTask ? 'TASK' : 'ACTIVITY',
        relatedId: activity.id
    });

    return activity;
};


const updateActivity = async (
    activityId,
    companyId,
    activityData,
    user
) => {
    const activity = await Activity.findOne({
        where: {
            id: activityId,
            company_id: companyId
        }
    });

    if (!activity) {
        return null;
    }

    const businessId = activityData.business_id ?? activity.business_id;

    const business = await Business.findOne({
        where: {
            id: businessId,
            company_id: companyId
        }
    });

    if (!business) {
        throw new Error('BUSINESS_NOT_FOUND');
    }

    const contactId = activityData.contact_id !== undefined
        ? activityData.contact_id
        : activity.contact_id;

    if (contactId) {
        const contact = await Contact.findOne({
            where: {
                id: contactId,
                business_id: businessId
            }
        });

        if (!contact) {
            throw new Error('CONTACT_NOT_FOUND');
        }
    }

    const assignedTo = activityData.assigned_to !== undefined
        ? activityData.assigned_to
        : activity.assigned_to;

    if (assignedTo) {
        const assignee = await User.findOne({
            where: {
                id: assignedTo,
                company_id: companyId
            }
        });

        if (!assignee) {
            throw new Error('ASSIGNEE_NOT_FOUND');
        }
    }

    const previousAssignee = activity.assigned_to;

    const isTask = activityData.type !== undefined
        ? activityData.type === 'TASK'
        : activity.type === 'TASK';

    const assigneeChanged =
        activityData.assigned_to !== undefined &&
        String(activityData.assigned_to || '') !==
        String(previousAssignee || '');

    await activity.update({
        business_id: businessId,
        contact_id: contactId || null,
        assigned_to: assignedTo || null,
        type: activityData.type ?? activity.type,
        title: activityData.title ?? activity.title,
        description: activityData.description !== undefined
            ? activityData.description
            : activity.description,
        due_date: activityData.due_date !== undefined
            ? activityData.due_date
            : activity.due_date,
        occurred_at: activityData.occurred_at !== undefined
            ? activityData.occurred_at
            : activity.occurred_at,
        status: activityData.status ?? activity.status
    });

    // Notify the new assignee when a task is reassigned.
    if (isTask && assigneeChanged && activity.assigned_to) {
        await notificationService.createNotification({
            companyId,
            userId: activity.assigned_to,
            title: 'Task Reassigned',
            message: `The task "${activity.title}" has been assigned to you.`,
            type: 'TASK',
            relatedId: activity.id
        });
    }

    return activity;
};


const deleteActivity = async (activityId, companyId) => {
    const activity = await Activity.findOne({
        where: {
            id: activityId,
            company_id: companyId
        }
    });

    if (!activity) {
        return null;
    }

    await activity.destroy();

    return activity;
};


module.exports = {
    getAllActivities,
    getActivityById,
    createActivity,
    updateActivity,
    deleteActivity
};
