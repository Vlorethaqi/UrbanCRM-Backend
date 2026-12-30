
'use strict';

const accountService = require('../services/account.service');

const createClient = async (req, res) => {
    try {
        const account = await accountService.createClient({
            ...req.body,
            companyId: req.user.company_id,
            createdBy: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: 'Client account created successfully.',
            data: account
        });
    } catch (error) {
        console.error('Create client error:', error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : 'Failed to create client account.'
        });
    }
};

const createPartner = async (req, res) => {
    try {
        const account = await accountService.createPartner({
            ...req.body,
            companyId: req.user.company_id,
            createdBy: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: 'Partner account created successfully.',
            data: account
        });
    } catch (error) {
        console.error('Create partner error:', error);

        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode
                ? error.message
                : 'Failed to create partner account.'
        });
    }
};

const getEmployees = async (req, res) => {
    try {
        const employees = await accountService.getEmployees(req.user.company_id);
        return res.status(200).json({ success: true, data: employees });
    } catch (error) {
        console.error('Get employees error:', error);
        return res.status(500).json({ success: false, message: 'Failed to retrieve employees.' });
    }
};

const createEmployee = async (req, res) => {
    try {
        const employee = await accountService.createEmployee({
            ...req.body,
            companyId: req.user.company_id
        });
        return res.status(201).json({ success: true, message: 'Employee account created successfully.', data: employee });
    } catch (error) {
        console.error('Create employee error:', error);
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.statusCode ? error.message : 'Failed to create employee account.'
        });
    }
};

const updateEmployee = async (req, res) => {
    try {
        const employee = await accountService.updateEmployee({
            employeeId: req.params.employeeId,
            companyId: req.user.company_id,
            ...req.body
        });
        if (!employee) {
            return res.status(404).json({ success: false, message: 'Employee not found.' });
        }
        return res.status(200).json({ success: true, message: 'Employee updated successfully.', data: employee });
    } catch (error) {
        console.error('Update employee error:', error);
        return res.status(500).json({ success: false, message: 'Failed to update employee.' });
    }
};

module.exports = {
    createClient,
    createPartner,
    getEmployees,
    createEmployee,
    updateEmployee
};
