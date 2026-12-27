
'use strict';

const express = require('express');
const router = express.Router();

const contactController = require('../controllers/contact.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');
const { validateContact } = require('../validators/contact.validator');

// Get all contacts
router.get(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    contactController.getAllContacts
);

// Get contact by ID
router.get(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    contactController.getContactById
);

// Create contact
router.post(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    validateContact,
    contactController.createContact
);

// Update contact
router.put(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    validateContact,
    contactController.updateContact
);

// Delete contact
router.delete(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    contactController.deleteContact
);

module.exports = router;
