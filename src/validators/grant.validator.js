
'use strict';

const allowedStatuses = ['UPCOMING', 'OPEN', 'CLOSED'];

const validateGrantFields = (req, res, next, isUpdate = false) => {
    const {
        title,
        funding_institution,
        min_amount,
        max_amount,
        open_date,
        deadline,
        status,
        eligible_sectors
    } = req.body;

    if (!isUpdate || title !== undefined) {
        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Grant title is required.'
            });
        }
    }

    if (!isUpdate || funding_institution !== undefined) {
        if (
            typeof funding_institution !== 'string' ||
            !funding_institution.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: 'Funding institution is required.'
            });
        }
    }

    if (
        min_amount !== undefined &&
        min_amount !== null &&
        (!Number.isFinite(Number(min_amount)) || Number(min_amount) < 0)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Minimum amount must be a non-negative number.'
        });
    }

    if (
        max_amount !== undefined &&
        max_amount !== null &&
        (!Number.isFinite(Number(max_amount)) || Number(max_amount) < 0)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Maximum amount must be a non-negative number.'
        });
    }

    if (
        min_amount !== undefined &&
        max_amount !== undefined &&
        Number(min_amount) > Number(max_amount)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Minimum amount cannot exceed maximum amount.'
        });
    }

    if (open_date && Number.isNaN(Date.parse(open_date))) {
        return res.status(400).json({
            success: false,
            message: 'Invalid opening date.'
        });
    }

    if (deadline && Number.isNaN(Date.parse(deadline))) {
        return res.status(400).json({
            success: false,
            message: 'Invalid deadline.'
        });
    }

    if (open_date && deadline && new Date(deadline) < new Date(open_date)) {
        return res.status(400).json({
            success: false,
            message: 'Deadline cannot be earlier than opening date.'
        });
    }

    if (status !== undefined && !allowedStatuses.includes(status)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid grant status.'
        });
    }

    if (
        eligible_sectors !== undefined &&
        (
            !Array.isArray(eligible_sectors) ||
            !eligible_sectors.every(
                sector => typeof sector === 'string' && sector.trim().length > 0
            )
        )
    ) {
        return res.status(400).json({
            success: false,
            message: 'Eligible sectors must be an array of non-empty strings.'
        });
    }

    next();
};

const validateGrant = (req, res, next) => {
    return validateGrantFields(req, res, next);
};

const validateGrantUpdate = (req, res, next) => {
    const allowedFields = [
        'title',
        'funding_institution',
        'description',
        'eligibility_criteria',
        'min_amount',
        'max_amount',
        'eligible_sectors',
        'open_date',
        'deadline',
        'status'
    ];

    const fields = Object.keys(req.body);

    if (fields.length === 0) {
        return res.status(400).json({
            success: false,
            message: 'At least one field is required for update.'
        });
    }

    const invalidFields = fields.filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        return res.status(400).json({
            success: false,
            message: `Invalid fields: ${invalidFields.join(', ')}.`
        });
    }

    return validateGrantFields(req, res, next, true);
};

const validateGrantChangeRequest = (req, res, next) => {
    const { action, reason, data } = req.body;

    if (!['UPDATE', 'DELETE'].includes(action)) {
        return res.status(400).json({
            success: false,
            message: 'Action must be UPDATE or DELETE.'
        });
    }

    if (typeof reason !== 'string' || !reason.trim() || reason.trim().length > 1000) {
        return res.status(400).json({
            success: false,
            message: 'A reason between 1 and 1000 characters is required.'
        });
    }

    if (action === 'UPDATE') {
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
            return res.status(400).json({
                success: false,
                message: 'Update request data is required.'
            });
        }

        const allowedFields = [
            'title', 'funding_institution', 'description', 'eligibility_criteria',
            'min_amount', 'max_amount', 'eligible_sectors', 'open_date', 'deadline', 'status'
        ];
        const invalidFields = Object.keys(data).filter((field) => !allowedFields.includes(field));

        if (invalidFields.length || Object.keys(data).length === 0) {
            return res.status(400).json({
                success: false,
                message: invalidFields.length
                    ? `Invalid fields: ${invalidFields.join(', ')}.`
                    : 'At least one grant field must be requested for update.'
            });
        }

        const originalBody = req.body;
        req.body = data;
        return validateGrantFields(req, res, (error) => {
            req.body = originalBody;
            if (error) return next(error);
            next();
        }, true);
    }

    next();
};

module.exports = {
    validateGrant,
    validateGrantUpdate,
    validateGrantChangeRequest
};
