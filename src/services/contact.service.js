
'use strict';

const { Contact, Business } = require('../../models');
const { Op } = require('sequelize');

const getAllContacts = async (companyId, filters = {}) => {
    const { search, business_id, is_primary } = filters;

    const page = Math.max(1, parseInt(filters.page, 10) || 1);
    const limit = Math.min(
        100,
        Math.max(1, parseInt(filters.limit, 10) || 10)
    );

    const offset = (page - 1) * limit;

    const contactWhere = {};

    if (search && search.trim()) {
        const searchValue = `%${search.trim()}%`;

        contactWhere[Op.or] = [
            { first_name: { [Op.iLike]: searchValue } },
            { last_name: { [Op.iLike]: searchValue } },
            { email: { [Op.iLike]: searchValue } }
        ];
    }

    if (business_id) {
        // Business ID is applied in the associated Business query below.
    }

    if (is_primary === 'true') {
        contactWhere.is_primary = true;
    } else if (is_primary === 'false') {
        contactWhere.is_primary = false;
    }

    const businessWhere = {
        company_id: companyId
    };

    if (business_id) {
        businessWhere.id = business_id;
    }

    const { count, rows } = await Contact.findAndCountAll({
        where: contactWhere,
        include: [{
            model: Business,
            as: 'business',
            where: businessWhere,
            attributes: ['id', 'name']
        }],
        order: [['created_at', 'DESC']],
        limit,
        offset,
        distinct: true
    });

    return {
        contacts: rows,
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

const getContactById = async (contactId, companyId) => {
    return await Contact.findOne({
        where: {
            id: contactId
        },
        include: [{
            model: Business,
            as: 'business',
            where: {
                company_id: companyId
            },
            attributes: ['id', 'name']
        }]
    });
};

const createContact = async (contactData, companyId) => {
    const business = await Business.findOne({
        where: {
            id: contactData.business_id,
            company_id: companyId
        }
    });

    if (!business) {
        return null;
    }

    return await Contact.create({
        business_id: contactData.business_id,
        first_name: contactData.first_name.trim(),
        last_name: contactData.last_name.trim(),
        position: contactData.position,
        email: contactData.email,
        phone: contactData.phone,
        is_primary: contactData.is_primary ?? false
    });
};

const updateContact = async (contactId, companyId, contactData) => {
    const contact = await getContactById(contactId, companyId);

    if (!contact) {
        return null;
    }

    if (contactData.business_id) {
        const business = await Business.findOne({
            where: {
                id: contactData.business_id,
                company_id: companyId
            }
        });

        if (!business) {
            return null;
        }
    }

    const allowedFields = [
        'business_id',
        'first_name',
        'last_name',
        'position',
        'email',
        'phone',
        'is_primary'
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
        if (contactData[field] !== undefined) {
            updateData[field] = contactData[field];

            if (
                (field === 'first_name' || field === 'last_name') &&
                typeof updateData[field] === 'string'
            ) {
                updateData[field] = updateData[field].trim();
            }
        }
    });

    await contact.update(updateData);

    return contact;
};

const deleteContact = async (contactId, companyId) => {
    const contact = await getContactById(contactId, companyId);

    if (!contact) {
        return null;
    }

    await contact.destroy();

    return contact;
};

module.exports = {
    getAllContacts,
    getContactById,
    createContact,
    updateContact,
    deleteContact
};
