
'use strict';

const { Grant } = require('../../models');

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

module.exports = {
    getAllGrants,
    getGrantById,
    createGrant,
    updateGrant,
    deleteGrant
};
