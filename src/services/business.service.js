
'use strict';

const { Business } = require('../../models');
const { Op } = require('sequelize');

const getAllBusinesses = async (companyId, filters = {}) => {
    const {
        search,
        business_number,
        status,
        sector,
        municipality
    } = filters;

    // Pagination
    const page = Math.max(1, parseInt(filters.page, 10) || 1);
    const limit = Math.min(
        100,
        Math.max(1, parseInt(filters.limit, 10) || 10)
    );

    const offset = (page - 1) * limit;

    // Base condition: company isolation
    const where = {
        company_id: companyId
    };

    // Search by business name or business number
    if (search && search.trim()) {
        const searchValue = `%${search.trim()}%`;

        where[Op.or] = [
            {
                name: {
                    [Op.iLike]: searchValue
                }
            },
            {
                business_number: {
                    [Op.iLike]: searchValue
                }
            }
        ];
    }

    // Filter by exact business number (partial matching)
    if (business_number && business_number.trim()) {
        where.business_number = {
            [Op.iLike]: `%${business_number.trim()}%`
        };
    }

    // Filter by status
    if (status && status.trim()) {
        where.status = status.trim().toUpperCase();
    }

    // Filter by sector
    if (sector && sector.trim()) {
        where.sector = {
            [Op.iLike]: sector.trim()
        };
    }

    // Filter by municipality
    if (municipality && municipality.trim()) {
        where.municipality = {
            [Op.iLike]: municipality.trim()
        };
    }

    const { count, rows } = await Business.findAndCountAll({
        where,
        order: [['created_at', 'DESC']],
        limit,
        offset
    });

    return {
        businesses: rows,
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
