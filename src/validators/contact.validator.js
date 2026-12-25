'use strict';

const validateContact = (req, res, next) => {
    const {
        business_id,
        first_name,
        last_name,
        position,
        email,
        phone,
        is_primary
    } = req.body;

    // Required fields
    if (!business_id || !first_name || !last_name) {
        return res.status(400).json({
            success: false,
            message: 'Business ID, first name and last name are required.'
        });
    }

    // Business ID validation
    if (!Number.isInteger(Number(business_id)) || Number(business_id) <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Business ID must be a valid positive integer.'
        });
    }

    // First name validation
    if (typeof first_name !== 'string' || !first_name.trim()) {
        return res.status(400).json({
            success: false,
            message: 'First name must be a non-empty string.'
        });
    }

    if (first_name.length > 100) {
        return res.status(400).json({
            success: false,
            message: 'First name cannot exceed 100 characters.'
        });
    }

    // Last name validation
    if (typeof last_name !== 'string' || !last_name.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Last name must be a non-empty string.'
        });
    }

    if (last_name.length > 100) {
        return res.status(400).json({
            success: false,
            message: 'Last name cannot exceed 100 characters.'
        });
    }

    // Optional fields validation
    if (position !== undefined &&
        (typeof position !== 'string' || position.length > 100)) {
        return res.status(400).json({
            success: false,
            message: 'Position must be a string with maximum 100 characters.'
        });
    }

    if (email !== undefined &&
        (typeof email !== 'string' || email.length > 150)) {
        return res.status(400).json({
            success: false,
            message: 'Email must be a string with maximum 150 characters.'
        });
    }

    if (phone !== undefined &&
        (typeof phone !== 'string' || phone.length > 30)) {
        return res.status(400).json({
            success: false,
            message: 'Phone must be a string with maximum 30 characters.'
        });
    }

    if (is_primary !== undefined && typeof is_primary !== 'boolean') {
        return res.status(400).json({
            success: false,
            message: 'Is primary must be a boolean value.'
        });
    }

    next();
};

module.exports = {
    validateContact
};