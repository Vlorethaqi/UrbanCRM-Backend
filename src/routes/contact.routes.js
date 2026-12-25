'use strict';

const express = require('express');
const router = express.Router();

const contactController = require('../controllers/contact.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { validateContact } = require('../validators/contact.validator');

// Get all contacts
router.get(
    '/',
    authenticateToken,
    contactController.getAllContacts
);

// Get contact by ID
router.get(
    '/:id',
    authenticateToken,
    contactController.getContactById
);

// Create contact
router.post(
    '/',
    authenticateToken,
    validateContact,
    contactController.createContact
);

// Update contact
router.put(
    '/:id',
    authenticateToken,
    validateContact,
    contactController.updateContact
);

// Delete contact
router.delete(
    '/:id',
    authenticateToken,
    contactController.deleteContact
);

module.exports = router;