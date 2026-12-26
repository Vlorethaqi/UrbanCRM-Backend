
'use strict';

const VALID_STAGES = [
    'LEAD',
    'QUALIFICATION',
    'PROPOSAL',
    'NEGOTIATION',
    'WON',
    'LOST'
];

const validateOpportunity = (req, res, next) => {
    const {
        business_id,
        contact_id,
        assigned_to,
        title,
        description,
        amount,
        currency,
        stage,
        expected_close_date
    } = req.body;

    if (
        !business_id ||
        !Number.isInteger(Number(business_id)) ||
        Number(business_id) <= 0
    ) {
        return res.status(400).json({
            success: false,
            message: 'A valid business_id is required.'
        });
    }

    if (!title || typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Title is required.'
        });
    }

    if (title.trim().length > 150) {
        return res.status(400).json({
            success: false,
            message: 'Title cannot exceed 150 characters.'
        });
    }

    if (contact_id !== undefined && contact_id !== null &&
        (!Number.isInteger(Number(contact_id)) || Number(contact_id) <= 0)) {
        return res.status(400).json({
            success: false,
            message: 'A valid contact_id is required.'
        });
    }

    if (assigned_to !== undefined && assigned_to !== null &&
        (!Number.isInteger(Number(assigned_to)) || Number(assigned_to) <= 0)) {
        return res.status(400).json({
            success: false,
            message: 'A valid assigned_to is required.'
        });
    }

    if (
        amount !== undefined &&
        (!Number.isFinite(Number(amount)) || Number(amount) < 0)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Amount must be a valid non-negative number.'
        });
    }

    if (
        currency !== undefined &&
        (typeof currency !== 'string' || !/^[A-Z]{3}$/.test(currency))
    ) {
        return res.status(400).json({
            success: false,
            message: 'Currency must be a valid 3-letter uppercase code.'
        });
    }

    if (stage !== undefined && !VALID_STAGES.includes(stage)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid opportunity stage.'
        });
    }

    if (
        description !== undefined &&
        description !== null &&
        typeof description !== 'string'
    ) {
        return res.status(400).json({
            success: false,
            message: 'Description must be a string.'
        });
    }

    if (
        expected_close_date !== undefined &&
        expected_close_date !== null &&
        Number.isNaN(Date.parse(expected_close_date))
    ) {
        return res.status(400).json({
            success: false,
            message: 'Expected close date must be a valid date.'
        });
    }

    next();
};

const validateOpportunityUpdate = (req, res, next) => {
    const {
        business_id,
        contact_id,
        assigned_to,
        title,
        description,
        amount,
        currency,
        stage,
        expected_close_date
    } = req.body;

    const hasFields = [
        business_id,
        contact_id,
        assigned_to,
        title,
        description,
        amount,
        currency,
        stage,
        expected_close_date
    ].some(value => value !== undefined);

    if (!hasFields) {
        return res.status(400).json({
            success: false,
            message: 'At least one field is required for update.'
        });
    }

    if (
        business_id !== undefined &&
        (!Number.isInteger(Number(business_id)) || Number(business_id) <= 0)
    ) {
        return res.status(400).json({
            success: false,
            message: 'A valid business_id is required.'
        });
    }

    if (contact_id !== undefined && contact_id !== null &&
        (!Number.isInteger(Number(contact_id)) || Number(contact_id) <= 0)) {
        return res.status(400).json({
            success: false,
            message: 'A valid contact_id is required.'
        });
    }

    if (assigned_to !== undefined && assigned_to !== null &&
        (!Number.isInteger(Number(assigned_to)) || Number(assigned_to) <= 0)) {
        return res.status(400).json({
            success: false,
            message: 'A valid assigned_to is required.'
        });
    }

    if (
        title !== undefined &&
        (typeof title !== 'string' || !title.trim() || title.trim().length > 150)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Title must contain between 1 and 150 characters.'
        });
    }

    if (
        amount !== undefined &&
        (!Number.isFinite(Number(amount)) || Number(amount) < 0)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Amount must be a valid non-negative number.'
        });
    }

    if (
        currency !== undefined &&
        (typeof currency !== 'string' || !/^[A-Z]{3}$/.test(currency))
    ) {
        return res.status(400).json({
            success: false,
            message: 'Currency must be a valid 3-letter uppercase code.'
        });
    }

    if (stage !== undefined && !VALID_STAGES.includes(stage)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid opportunity stage.'
        });
    }

    if (
        description !== undefined &&
        description !== null &&
        typeof description !== 'string'
    ) {
        return res.status(400).json({
            success: false,
            message: 'Description must be a string.'
        });
    }

    if (
        expected_close_date !== undefined &&
        expected_close_date !== null &&
        Number.isNaN(Date.parse(expected_close_date))
    ) {
        return res.status(400).json({
            success: false,
            message: 'Expected close date must be a valid date.'
        });
    }

    next();
};

module.exports = {
    validateOpportunity,
    validateOpportunityUpdate
};
