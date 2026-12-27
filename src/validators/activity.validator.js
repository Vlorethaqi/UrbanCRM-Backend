
'use strict';

const validateActivity = (req, res, next) => {
    const {
        business_id,
        contact_id,
        assigned_to,
        type,
        title,
        description,
        due_date,
        occurred_at,
        status
    } = req.body;

    const allowedTypes = [
        'CALL',
        'EMAIL',
        'SMS',
        'MEETING',
        'OTHER',
        'TASK'
    ];

    const allowedStatuses = [
        'PENDING',
        'IN_PROGRESS',
        'COMPLETED',
        'CANCELLED'
    ];

    // Validate business_id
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

    // Validate activity type
    if (!type || !allowedTypes.includes(type)) {
        return res.status(400).json({
            success: false,
            message: 'A valid activity type is required.'
        });
    }

    // Validate title
    if (
        !title ||
        typeof title !== 'string' ||
        !title.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: 'Activity title is required.'
        });
    }

    if (title.length > 150) {
        return res.status(400).json({
            success: false,
            message: 'Activity title cannot exceed 150 characters.'
        });
    }

    // Validate contact_id
    if (
        contact_id !== undefined &&
        contact_id !== null &&
        (
            !Number.isInteger(Number(contact_id)) ||
            Number(contact_id) <= 0
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'A valid contact_id is required.'
        });
    }

    // Validate assigned_to
    if (
        assigned_to !== undefined &&
        assigned_to !== null &&
        (
            !Number.isInteger(Number(assigned_to)) ||
            Number(assigned_to) <= 0
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'A valid assigned_to is required.'
        });
    }

    // Validate status
    if (status && !allowedStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid activity status.'
        });
    }

    // Validate description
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

    // Validate due_date
    if (
        due_date !== undefined &&
        due_date !== null &&
        (
            typeof due_date !== 'string' ||
            Number.isNaN(Date.parse(due_date))
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'A valid due_date is required.'
        });
    }

    // Validate occurred_at
    if (
        occurred_at !== undefined &&
        occurred_at !== null &&
        (
            typeof occurred_at !== 'string' ||
            Number.isNaN(Date.parse(occurred_at))
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'A valid occurred_at is required.'
        });
    }

    next();
};


const validateActivityUpdate = (req, res, next) => {
    const {
        business_id,
        contact_id,
        assigned_to,
        type,
        title,
        description,
        due_date,
        occurred_at,
        status
    } = req.body;

    const allowedTypes = [
        'CALL',
        'EMAIL',
        'SMS',
        'MEETING',
        'OTHER',
        'TASK'
    ];

    const allowedStatuses = [
        'PENDING',
        'IN_PROGRESS',
        'COMPLETED',
        'CANCELLED'
    ];

    // Check that at least one field is provided
    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({
            success: false,
            message: 'At least one field must be provided.'
        });
    }

    // Validate business_id
    if (
        business_id !== undefined &&
        (
            !Number.isInteger(Number(business_id)) ||
            Number(business_id) <= 0
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'A valid business_id is required.'
        });
    }

    // Validate contact_id
    if (
        contact_id !== undefined &&
        contact_id !== null &&
        (
            !Number.isInteger(Number(contact_id)) ||
            Number(contact_id) <= 0
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'A valid contact_id is required.'
        });
    }

    // Validate assigned_to
    if (
        assigned_to !== undefined &&
        assigned_to !== null &&
        (
            !Number.isInteger(Number(assigned_to)) ||
            Number(assigned_to) <= 0
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'A valid assigned_to is required.'
        });
    }

    // Validate activity type
    if (
        type !== undefined &&
        !allowedTypes.includes(type)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Invalid activity type.'
        });
    }

    // Validate title
    if (
        title !== undefined &&
        (
            typeof title !== 'string' ||
            !title.trim() ||
            title.length > 150
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'Title must be a non-empty string with maximum 150 characters.'
        });
    }

    // Validate status
    if (
        status !== undefined &&
        !allowedStatuses.includes(status)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Invalid activity status.'
        });
    }

    // Validate description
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

    // Validate due_date
    if (
        due_date !== undefined &&
        due_date !== null &&
        (
            typeof due_date !== 'string' ||
            Number.isNaN(Date.parse(due_date))
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'A valid due_date is required.'
        });
    }

    // Validate occurred_at
    if (
        occurred_at !== undefined &&
        occurred_at !== null &&
        (
            typeof occurred_at !== 'string' ||
            Number.isNaN(Date.parse(occurred_at))
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'A valid occurred_at is required.'
        });
    }

    next();
};


module.exports = {
    validateActivity,
    validateActivityUpdate
};
