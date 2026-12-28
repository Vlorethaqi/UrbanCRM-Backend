
'use strict';

const validateBusiness = (req, res, next, isUpdate = false) => {
    const {
        name,
        business_number,
        sector,
        municipality,
        business_size,
        status,
        lead_source,
        description
    } = req.body;

    const errors = [];

    // Name
    if (!isUpdate && (!name || typeof name !== 'string' || !name.trim())) {
        errors.push('Business name is required.');
    }

    if (name !== undefined &&
        (typeof name !== 'string' || !name.trim())) {
        errors.push('Business name must be a non-empty string.');
    }

    // Text fields
    const textFields = {
        business_number: 'Business number',
        sector: 'Sector',
        municipality: 'Municipality',
        lead_source: 'Lead source',
        description: 'Description'
    };

    for (const [field, label] of Object.entries(textFields)) {
        if (req.body[field] !== undefined &&
            typeof req.body[field] !== 'string') {
            errors.push(`${label} must be a string.`);
        }
    }

    // Business size
    const allowedSizes = ['SMALL', 'MEDIUM', 'LARGE'];

    if (business_size !== undefined &&
        !allowedSizes.includes(business_size)) {
        errors.push('Invalid business size.');
    }

    // Status
    const allowedStatuses = [
        'PROSPECT',
        'EXISTING',
        'ACTIVE',
        'INACTIVE'
    ];

    if (status !== undefined &&
        !allowedStatuses.includes(status)) {
        errors.push('Invalid business status.');
    }

    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed.',
            errors
        });
    }

    next();
};

const validateCreateBusiness = (req, res, next) => {
    return validateBusiness(req, res, next, false);
};

const validateUpdateBusiness = (req, res, next) => {
    return validateBusiness(req, res, next, true);
};

module.exports = {
    validateCreateBusiness,
    validateUpdateBusiness
};
