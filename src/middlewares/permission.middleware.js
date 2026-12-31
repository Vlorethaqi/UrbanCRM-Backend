'use strict';

const { User, Role } = require('../../models');

const VALID_MODULES = [
    'dashboard',
    'businesses',
    'contacts',
    'activities',
    'opportunities',
    'grants'
];

const VALID_ACTIONS = ['view', 'create', 'update', 'delete'];

const authorizePermission = (moduleName, action) => {
    return async (req, res, next) => {
        if (!VALID_MODULES.includes(moduleName) || !VALID_ACTIONS.includes(action)) {
            return res.status(500).json({
                success: false,
                message: 'Invalid permission configuration.'
            });
        }

        // Company context already verifies these privileged accounts. Their
        // tenant context may intentionally differ from their own company_id.
        if (['SUPER_ADMIN', 'ADMIN'].includes(req.user?.role)) {
            return next();
        }

        try {
            const user = await User.findOne({
                where: {
                    id: req.user.id,
                    company_id: req.authenticatedCompanyId ?? req.user.company_id,
                    is_active: true
                },
                include: [{ model: Role, as: 'role', attributes: ['name'] }]
            });

            if (!user) {
                return res.status(401).json({
                    success: false,
                    message: 'User account is inactive or unavailable.'
                });
            }

            if (['SUPER_ADMIN', 'ADMIN'].includes(user.role?.name)) {
                return next();
            }

            const modulePermissions = user.permissions?.[moduleName] || [];

            if (!modulePermissions.includes(action)) {
                return res.status(403).json({
                    success: false,
                    message: `You do not have permission to ${action} ${moduleName}.`
                });
            }

            return next();
        } catch (error) {
            console.error('Permission check error:', error);
            return res.status(500).json({
                success: false,
                message: 'Unable to verify user permissions.'
            });
        }
    };
};

module.exports = { authorizePermission, VALID_MODULES, VALID_ACTIONS };
