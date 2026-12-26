
'use strict';

const {
    Business,
    Contact,
    Activity,
    Opportunity,
    Sequelize
} = require('../../models');

const { Op } = Sequelize;

const getDashboardStats = async (companyId) => {
    const today = new Date();

    const [
        totalBusinesses,
        activeBusinesses,
        prospectBusinesses,
        totalContacts,
        totalActivities,
        pendingActivities,
        completedActivities,
        overdueActivities,
        totalOpportunities,
        wonOpportunities,
        pipelineValue,
        opportunitiesByStage
    ] = await Promise.all([
        Business.count({
            where: { company_id: companyId }
        }),

        Business.count({
            where: {
                company_id: companyId,
                status: 'ACTIVE'
            }
        }),

        Business.count({
            where: {
                company_id: companyId,
                status: 'PROSPECT'
            }
        }),

        Contact.count({
            include: [{
                model: Business,
                as: 'business',
                where: { company_id: companyId },
                attributes: [],
                required: true
            }]
        }),

        Activity.count({
            where: { company_id: companyId }
        }),

        Activity.count({
            where: {
                company_id: companyId,
                status: 'PENDING'
            }
        }),

        Activity.count({
            where: {
                company_id: companyId,
                status: 'COMPLETED'
            }
        }),

        Activity.count({
            where: {
                company_id: companyId,
                status: {
                    [Op.in]: ['PENDING', 'IN_PROGRESS']
                },
                due_date: {
                    [Op.lt]: today
                }
            }
        }),

        Opportunity.count({
            where: { company_id: companyId }
        }),

        Opportunity.count({
            where: {
                company_id: companyId,
                stage: 'WON'
            }
        }),

        Opportunity.sum('amount', {
            where: {
                company_id: companyId,
                stage: {
                    [Op.notIn]: ['WON', 'LOST']
                }
            }
        }),

        Opportunity.findAll({
            attributes: [
                'stage',
                [Sequelize.fn('COUNT', Sequelize.col('id')), 'count']
            ],
            where: { company_id: companyId },
            group: ['stage'],
            raw: true
        })
    ]);

    return {
        businesses: {
            total: totalBusinesses,
            active: activeBusinesses,
            prospects: prospectBusinesses
        },

        contacts: {
            total: totalContacts
        },

        activities: {
            total: totalActivities,
            pending: pendingActivities,
            completed: completedActivities,
            overdue: overdueActivities
        },

        opportunities: {
            total: totalOpportunities,
            won: wonOpportunities,
            pipeline_value: Number(pipelineValue || 0),
            by_stage: opportunitiesByStage
        }
    };
};

module.exports = {
    getDashboardStats
};
