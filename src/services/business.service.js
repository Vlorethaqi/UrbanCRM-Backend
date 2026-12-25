'use strict';

const { Business } = require('../../models');


const getAllBusinesses = async (companyId) => {
    const businesses = await Business.findAll({
        where: {
            company_id: companyId
        },
        order: [['created_at', 'DESC']]
    });

    return businesses;
};

const createBusiness = async (businessData, user) => {
    const business = await Business.create({
        company_id: user.company_id,
        created_by: user.id,
        name: businessData.name,
        business_number: businessData.business_number,
        sector: businessData.sector,
        municipality: businessData.municipality,
        business_size: businessData.business_size,
        status: businessData.status || 'PROSPECT',
        lead_source: businessData.lead_source,
        description: businessData.description
    });

    return business;
};


const getBusinessById = async (businessId, companyId) => {
    const business = await Business.findOne({
        where: {
            id: businessId,
            company_id: companyId
        }
    });

    return business;
};


const updateBusiness = async (businessId, companyId, businessData) => {
    const business = await Business.findOne({
        where: {
            id: businessId,
            company_id: companyId
        }
    });

    if (!business) {
        return null;
    }

    await business.update({
        name: businessData.name ?? business.name,
        business_number: businessData.business_number ?? business.business_number,
        sector: businessData.sector ?? business.sector,
        municipality: businessData.municipality ?? business.municipality,
        business_size: businessData.business_size ?? business.business_size,
        status: businessData.status ?? business.status,
        lead_source: businessData.lead_source ?? business.lead_source,
        description: businessData.description ?? business.description
    });

    return business;
};

const deleteBusiness = async (businessId, companyId) => {
    const business = await Business.findOne({
        where: {
            id: businessId,
            company_id: companyId
        }
    });

    if (!business) {
        return null;
    }

    await business.destroy();

    return business;
};
module.exports = {
    getAllBusinesses,
    createBusiness,
    getBusinessById,
    updateBusiness,
    deleteBusiness

};