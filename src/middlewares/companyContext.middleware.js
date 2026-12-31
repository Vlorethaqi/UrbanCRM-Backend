'use strict';

const { Company, User, Role } = require('../../models');

const resolveCompanyContext = async (req, res, next) => {
    try {
        const authenticatedUser = await User.findOne({
            where: { id: req.user.id, is_active: true },
            include: [{ model: Role, as: 'role', attributes: ['name'] }]
        });

        if (!authenticatedUser || authenticatedUser.role?.name !== req.user.role) {
            return res.status(401).json({
                success: false,
                message: 'User account is inactive or unavailable.'
            });
        }

        req.authenticatedCompanyId = authenticatedUser.company_id;

        if (authenticatedUser.role.name === 'SUPER_ADMIN') {
            const requestedCompanyId = req.get('x-company-id') || authenticatedUser.company_id;

            if (!requestedCompanyId) {
                return res.status(400).json({
                    success: false,
                    message: 'Select a company to access its workspace.'
                });
            }

            const company = await Company.findByPk(requestedCompanyId, {
                attributes: ['id']
            });

            if (!company) {
                return res.status(404).json({
                    success: false,
                    message: 'Selected company was not found.'
                });
            }

            req.tenantCompanyId = company.id;
            req.user.company_id = company.id;
            return next();
        }

        if (!authenticatedUser.company_id) {
            return res.status(403).json({
                success: false,
                message: 'This account is not assigned to a company.'
            });
        }

        req.tenantCompanyId = authenticatedUser.company_id;
        req.user.company_id = authenticatedUser.company_id;
        return next();
    } catch (error) {
        console.error('Resolve company context error:', error);
        return res.status(500).json({
            success: false,
            message: 'Unable to resolve the active company.'
        });
    }
};

const validateActivePlatformAdmin = async (req, res, next) => {
    try {
        const user = await User.findOne({
            where: { id: req.user.id, is_active: true },
            include: [{ model: Role, as: 'role', attributes: ['name'] }]
        });

        if (!user || user.role?.name !== 'SUPER_ADMIN') {
            return res.status(401).json({
                success: false,
                message: 'Active platform administrator account is required.'
            });
        }

        return next();
    } catch (error) {
        console.error('Validate platform administrator error:', error);
        return res.status(500).json({ success: false, message: 'Unable to verify platform administrator.' });
    }
};

module.exports = { resolveCompanyContext, validateActivePlatformAdmin };
