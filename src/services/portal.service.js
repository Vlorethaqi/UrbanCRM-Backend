
'use strict';

const {
    User,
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

// Retrieve partner profile, referral code and accessible businesses
const getPartnerBusinesses = async (userId, companyId) => {
    const partner = await User.findOne({
        where: {
            id: userId,
            company_id: companyId
        },
        attributes: [
            'id',
            'first_name',
            'last_name',
            'email',
            'referral_code'
        ]
    });

    if (!partner) {
        const error = new Error('Partner not found.');
        error.statusCode = 404;
        throw error;
    }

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

    return {
        partner: {
            id: partner.id,
            first_name: partner.first_name,
            last_name: partner.last_name,
            email: partner.email,
            referral_code: partner.referral_code
        },
        businesses: accessRecords.map(record => ({
            access_level: record.access_level,
            business: record.business
        }))
    };
};

module.exports = {
    getClientBusinesses,
    getPartnerBusinesses
};
