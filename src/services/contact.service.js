'use strict';

const { Contact, Business } = require('../../models');

const getAllContacts = async (companyId) => {
    return await Contact.findAll({
        include: [{
            model: Business,
            as: 'business',
            where: {
                company_id: companyId
            },
            attributes: ['id', 'name']
        }],
        order: [['created_at', 'DESC']]
    });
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