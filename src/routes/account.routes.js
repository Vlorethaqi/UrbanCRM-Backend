
'use strict';

const express = require('express');
const router = express.Router();

const accountController = require('../controllers/account.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');
const { validateCreateEmployee, validateUpdateEmployee } = require('../validators/employee.validator');
const { resolveCompanyContext } = require('../middlewares/companyContext.middleware');

// All account routes require authentication
router.use(authenticateToken, resolveCompanyContext);

// Create CLIENT account
router.post(
    '/clients',
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    accountController.createClient
);

router.get(
    '/employees',
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    accountController.getEmployees
);

router.post(
    '/employees',
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    validateCreateEmployee,
    accountController.createEmployee
);

router.put(
    '/employees/:employeeId',
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    validateUpdateEmployee,
    accountController.updateEmployee
);

// Create PARTNER account
router.post(
    '/partners',
    authorizeRoles('SUPER_ADMIN', 'ADMIN'),
    accountController.createPartner
);

module.exports = router;
