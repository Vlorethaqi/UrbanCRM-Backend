
'use strict';

const {
    Business,
    BusinessUser,
    Contact
} = require('../../models');

// Retrieve businesses accessible by a client
const getClientBusinesses = async (userId, companyId) => {
    const accessRecords = await BusinessUser.findAll({
        where: {
            user_id: userId
        },
        include: [
            {
                model: Business,
                as: 'business',
                where: {
                    company_id: companyId
                },
                attributes: [
                    'id',
                    'name',
                    'business_number',
                    'sector',
                    'municipality',
                    'business_size',
                    'status',
                    'description'
                ],
                include: [
                    {
                        model: Contact,
                        as: 'contacts',
                        attributes: [
                            'id',
                            'first_name',
                            'last_name',
                            'email',
                            'phone',
                            'position'
                        ]
                    }
                ]
            }
        ]
    });

    return accessRecords.map(record => ({
        access_level: record.access_level,
        business: record.business
    }));
};

// Retrieve businesses accessible by a partner
const getPartnerBusinesses = async (userId, companyId) => {
    const accessRecords = await BusinessUser.findAll({
        where: {
            user_id: userId
        },
        include: [
            {
                model: Business,
                as: 'business',
                where: {
                    company_id: companyId
                },
                attributes: [
                    'id',
                    'name',
                    'business_number',
                    'sector',
                    'municipality',
                    'business_size',
                    'status',
                    'description'
                ]
            }
        ]
    });

    return accessRecords.map(record => ({
        access_level: record.access_level,
        business: record.business
    }));
};

module.exports = {
    getClientBusinesses,
    getPartnerBusinesses
};
