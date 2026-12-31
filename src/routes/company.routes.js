'use strict';

const express = require('express');
const router = express.Router();

const companyController = require('../controllers/company.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { authorizeRoles } = require('../middlewares/role.middleware');
const { validateActivePlatformAdmin } = require('../middlewares/companyContext.middleware');

router.use(authenticateToken, authorizeRoles('SUPER_ADMIN'), validateActivePlatformAdmin);

router.get('/', companyController.listCompanies);
router.post('/', companyController.createCompany);
router.put('/:companyId', companyController.updateCompany);

module.exports = router;
