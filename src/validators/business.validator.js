'use strict';

const validateCreateBusiness = (req, res, next) => {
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

    // Business name is required
    if (!name || typeof name !== 'string' || !name.trim()) {
        errors.push('Business name is required.');
    }

    // Business number validation
    if (business_number !== undefined &&
        typeof business_number !== 'string') {
        errors.push('Business number must be a string.');
    }

    // Sector validation
    if (sector !== undefined && typeof sector !== 'string') {
        errors.push('Sector must be a string.');
    }

    // Municipality validation
    if (municipality !== undefined &&
        typeof municipality !== 'string') {
        errors.push('Municipality must be a string.');
    }

    // Business size validation
    if (business_size !== undefined &&
        typeof business_size !== 'string') {
        errors.push('Business size must be a string.');
    }

    // Status validation
    const allowedStatuses = [
        'PROSPECT',
        'EXISTING',
        'ACTIVE',
        'INACTIVE'
    ];

    if (status !== undefined && !allowedStatuses.includes(status)) {
        errors.push('Invalid business status.');
    }

    // Lead source validation
    if (lead_source !== undefined &&
        typeof lead_source !== 'string') {
        errors.push('Lead source must be a string.');
    }

    // Description validation
    if (description !== undefined &&
        typeof description !== 'string') {
        errors.push('Description must be a string.');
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

module.exports = {
    validateCreateBusiness
};