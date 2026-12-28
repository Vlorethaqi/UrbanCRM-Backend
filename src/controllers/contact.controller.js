
'use strict';

const contactService = require('../services/contact.service');

const getAllContacts = async (req, res) => {
    try {
        const result = await contactService.getAllContacts(
            req.user.company_id,
            req.query
        );

        res.status(200).json({
            success: true,
            message: 'Contacts retrieved successfully.',
            data: result.contacts,
            pagination: result.pagination
        });

    } catch (error) {
        console.error('Error retrieving contacts:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to retrieve contacts.'
        });
    }
};

const getContactById = async (req, res) => {
    try {
        const contact = await contactService.getContactById(
            req.params.id,
            req.user.company_id
        );

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Contact retrieved successfully.',
            data: contact
        });

    } catch (error) {
        console.error('Error retrieving contact:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to retrieve contact.'
        });
    }
};

const createContact = async (req, res) => {
    try {
        const contact = await contactService.createContact(
            req.body,
            req.user.company_id
        );

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Business not found.'
            });
        }

        res.status(201).json({
            success: true,
            message: 'Contact created successfully.',
            data: contact
        });

    } catch (error) {
        console.error('Error creating contact:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to create contact.'
        });
    }
};

const updateContact = async (req, res) => {
    try {
        const contact = await contactService.updateContact(
            req.params.id,
            req.user.company_id,
            req.body
        );

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact or associated business not found.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Contact updated successfully.',
            data: contact
        });

    } catch (error) {
        console.error('Error updating contact:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to update contact.'
        });
    }
};

const deleteContact = async (req, res) => {
    try {
        const contact = await contactService.deleteContact(
            req.params.id,
            req.user.company_id
        );

        if (!contact) {
            return res.status(404).json({
                success: false,
                message: 'Contact not found.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Contact deleted successfully.',
            data: contact
        });

    } catch (error) {
        console.error('Error deleting contact:', error);

        res.status(500).json({
            success: false,
            message: 'Failed to delete contact.'
        });
    }
};

module.exports = {
    getAllContacts,
    getContactById,
    createContact,
    updateContact,
    deleteContact
};
