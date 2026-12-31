'use strict';

const companyService = require('../services/company.service');

const listCompanies = async (req, res) => {
    try {
        const companies = await companyService.listCompanies();
        return res.status(200).json({ success: true, data: companies });
    } catch (error) {
        console.error('List companies error:', error);
        return res.status(500).json({ success: false, message: 'Failed to retrieve companies.' });
    }
};

const createCompany = async (req, res) => {
    try {
        const result = await companyService.createCompany(req.body);
        return res.status(201).json({
            success: true,
            message: 'Company and administrator created successfully.',
            data: result
        });
    } catch (error) {
        console.error('Create company error:', error);
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode ? error.message : 'Failed to create company.'
        });
    }
};

const updateCompany = async (req, res) => {
    try {
        if (req.body.name !== undefined && !req.body.name.trim()) {
            return res.status(400).json({ success: false, message: 'Company name cannot be empty.' });
        }

        const company = await companyService.updateCompany(req.params.companyId, req.body);
        if (!company) {
            return res.status(404).json({ success: false, message: 'Company not found.' });
        }

        return res.status(200).json({ success: true, message: 'Company updated successfully.', data: company });
    } catch (error) {
        console.error('Update company error:', error);
        const status = error.name === 'SequelizeUniqueConstraintError' ? 409 : 500;
        return res.status(status).json({
            success: false,
            message: status === 409 ? 'A company with this email already exists.' : 'Failed to update company.'
        });
    }
};

module.exports = { listCompanies, createCompany, updateCompany };
