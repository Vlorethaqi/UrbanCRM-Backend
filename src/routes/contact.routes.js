
'use strict';

const express = require('express');
const router = express.Router();

const contactController = require('../controllers/contact.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');
const { authorizePermission } = require('../middlewares/permission.middleware');
const { validateContact } = require('../validators/contact.validator');
const { resolveCompanyContext } = require('../middlewares/companyContext.middleware');

router.use(authenticateToken, resolveCompanyContext);

// Get all contacts
router.get(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('contacts', 'view'),
    contactController.getAllContacts
);

// Get contact by ID
router.get(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('contacts', 'view'),
    contactController.getContactById
);

// Create contact
router.post(
    '/',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('contacts', 'create'),
    validateContact,
    contactController.createContact
);

// Update contact
router.put(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('contacts', 'update'),
    validateContact,
    contactController.updateContact
);

// Delete contact
router.delete(
    '/:id',
    authenticateToken,
    authorizeRoles('SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'),
    authorizePermission('contacts', 'delete'),
    contactController.deleteContact
);

module.exports = router;
