
'use strict';

const {
    Activity,
    Business,
    Contact,
    User
} = require('../../models');


const getAllActivities = async (companyId, filters = {}) => {
    const where = {
        company_id: companyId
    };

    if (filters.business_id !== undefined) {
        where.business_id = filters.business_id;
    }

    if (filters.contact_id !== undefined) {
        where.contact_id = filters.contact_id;
    }

    if (filters.type !== undefined) {
        where.type = filters.type;
    }

    if (filters.status !== undefined) {
        where.status = filters.status;
    }

    return await Activity.findAll({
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
                attributes: ['id', 'first_name', 'last_name', 'email']
            }
        ],
        order: [['created_at', 'DESC']]
    });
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
                attributes: ['id', 'first_name', 'last_name', 'email']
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

    return await Activity.create({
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
};


const updateActivity = async (activityId, companyId, activityData) => {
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
