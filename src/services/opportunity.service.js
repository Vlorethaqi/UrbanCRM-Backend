
'use strict';

const {
    Opportunity,
    Business,
    Contact,
    User
} = require('../../models');

const getAllOpportunities = async (companyId) => {
    return await Opportunity.findAll({
        where: {
            company_id: companyId
        },
        include: [
            {
                model: Business,
                as: 'business',
                attributes: ['id', 'name', 'business_number']
            },
            {
                model: Contact,
                as: 'contact',
                attributes: ['id', 'first_name', 'last_name', 'email'],
                required: false
            },
            {
                model: User,
                as: 'assignee',
                attributes: ['id', 'first_name', 'last_name', 'email'],
                required: false
            }
        ],
        order: [['created_at', 'DESC']]
    });
};

const getOpportunityById = async (opportunityId, companyId) => {
    return await Opportunity.findOne({
        where: {
            id: opportunityId,
            company_id: companyId
        },
        include: [
            {
                model: Business,
                as: 'business',
                attributes: ['id', 'name', 'business_number']
            },
            {
                model: Contact,
                as: 'contact',
                attributes: ['id', 'first_name', 'last_name', 'email'],
                required: false
            },
            {
                model: User,
                as: 'assignee',
                attributes: ['id', 'first_name', 'last_name', 'email'],
                required: false
            }
        ]
    });
};

const createOpportunity = async (opportunityData, user) => {
    const business = await Business.findOne({
        where: {
            id: opportunityData.business_id,
            company_id: user.company_id
        }
    });

    if (!business) {
        throw new Error('BUSINESS_NOT_FOUND');
    }

    if (opportunityData.contact_id) {
        const contact = await Contact.findOne({
            where: {
                id: opportunityData.contact_id,
                business_id: opportunityData.business_id
            }
        });

        if (!contact) {
            throw new Error('CONTACT_NOT_FOUND');
        }
    }

    if (opportunityData.assigned_to) {
        const assignee = await User.findOne({
            where: {
                id: opportunityData.assigned_to,
                company_id: user.company_id
            }
        });

        if (!assignee) {
            throw new Error('ASSIGNEE_NOT_FOUND');
        }
    }

    return await Opportunity.create({
        company_id: user.company_id,
        business_id: opportunityData.business_id,
        contact_id: opportunityData.contact_id || null,
        assigned_to: opportunityData.assigned_to || null,
        created_by: user.id,
        title: opportunityData.title,
        description: opportunityData.description,
        amount: opportunityData.amount ?? 0,
        currency: opportunityData.currency || 'EUR',
        stage: opportunityData.stage || 'LEAD',
        expected_close_date: opportunityData.expected_close_date || null
    });
};

const updateOpportunity = async (opportunityId, companyId, opportunityData) => {
    const opportunity = await Opportunity.findOne({
        where: {
            id: opportunityId,
            company_id: companyId
        }
    });

    if (!opportunity) {
        return null;
    }

    const businessId = opportunityData.business_id ?? opportunity.business_id;

    const business = await Business.findOne({
        where: {
            id: businessId,
            company_id: companyId
        }
    });

    if (!business) {
        throw new Error('BUSINESS_NOT_FOUND');
    }

    const contactId = opportunityData.contact_id !== undefined
        ? opportunityData.contact_id
        : opportunity.contact_id;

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

    const assignedTo = opportunityData.assigned_to !== undefined
        ? opportunityData.assigned_to
        : opportunity.assigned_to;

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

    await opportunity.update({
        business_id: businessId,
        contact_id: contactId || null,
        assigned_to: assignedTo || null,
        title: opportunityData.title ?? opportunity.title,
        description: opportunityData.description ?? opportunity.description,
        amount: opportunityData.amount ?? opportunity.amount,
        currency: opportunityData.currency ?? opportunity.currency,
        stage: opportunityData.stage ?? opportunity.stage,
        expected_close_date: opportunityData.expected_close_date !== undefined
            ? opportunityData.expected_close_date
            : opportunity.expected_close_date
    });

    return opportunity;
};

const deleteOpportunity = async (opportunityId, companyId) => {
    const opportunity = await Opportunity.findOne({
        where: {
            id: opportunityId,
            company_id: companyId
        }
    });

    if (!opportunity) {
        return null;
    }

    await opportunity.destroy();

    return opportunity;
};

module.exports = {
    getAllOpportunities,
    getOpportunityById,
    createOpportunity,
    updateOpportunity,
    deleteOpportunity
};
