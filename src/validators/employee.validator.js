'use strict';

const { VALID_MODULES, VALID_ACTIONS } = require('../middlewares/permission.middleware');

const validatePermissions = (permissions) => {
    if (!permissions || typeof permissions !== 'object' || Array.isArray(permissions)) {
        return 'Permissions must be an object keyed by module.';
    }

    for (const [moduleName, actions] of Object.entries(permissions)) {
        if (!VALID_MODULES.includes(moduleName)) {
            return `Unknown permission module: ${moduleName}.`;
        }

        if (!Array.isArray(actions) || actions.some((action) => !VALID_ACTIONS.includes(action))) {
            return `Invalid actions for module ${moduleName}.`;
        }
    }

    return null;
};

const validateCreateEmployee = (req, res, next) => {
    const { first_name, last_name, email, password, permissions, job_title } = req.body;

    if (typeof first_name !== 'string' || !first_name.trim() || first_name.trim().length > 100) {
        return res.status(400).json({ success: false, message: 'A valid first name is required.' });
    }

    if (typeof last_name !== 'string' || !last_name.trim() || last_name.trim().length > 100) {
        return res.status(400).json({ success: false, message: 'A valid last name is required.' });
    }

    if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return res.status(400).json({ success: false, message: 'A valid email address is required.' });
    }

    if (typeof password !== 'string' || password.length < 8) {
        return res.status(400).json({ success: false, message: 'Password must contain at least 8 characters.' });
    }

    if (job_title !== undefined && (typeof job_title !== 'string' || job_title.length > 120)) {
        return res.status(400).json({ success: false, message: 'Job title must be at most 120 characters.' });
    }

    const permissionError = validatePermissions(permissions);
    if (permissionError) {
        return res.status(400).json({ success: false, message: permissionError });
    }

    return next();
};

const validateUpdateEmployee = (req, res, next) => {
    const { job_title, permissions, is_active, password } = req.body;
    const fields = Object.keys(req.body);

    if (!fields.length || fields.some((field) => !['job_title', 'permissions', 'is_active', 'password'].includes(field))) {
        return res.status(400).json({ success: false, message: 'Provide valid employee fields to update.' });
    }

    if (job_title !== undefined && job_title !== null && (typeof job_title !== 'string' || job_title.length > 120)) {
        return res.status(400).json({ success: false, message: 'Job title must be at most 120 characters.' });
    }

    if (is_active !== undefined && typeof is_active !== 'boolean') {
        return res.status(400).json({ success: false, message: 'is_active must be a boolean.' });
    }

    if (password !== undefined && (typeof password !== 'string' || password.length < 8)) {
        return res.status(400).json({ success: false, message: 'Password must contain at least 8 characters.' });
    }

    if (permissions !== undefined) {
        const permissionError = validatePermissions(permissions);
        if (permissionError) {
            return res.status(400).json({ success: false, message: permissionError });
        }
    }

    return next();
};

module.exports = { validateCreateEmployee, validateUpdateEmployee };
