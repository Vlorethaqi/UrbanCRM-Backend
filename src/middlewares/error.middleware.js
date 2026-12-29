'use strict';

const errorHandler = (err, req, res, next) => {
    console.error('API Error:', err);

    let statusCode = err.statusCode || err.status || 500;
    let message = err.message || 'Internal server error.';

    // Sequelize validation errors
    if (err.name === 'SequelizeValidationError') {
        statusCode = 400;
        message = err.errors.map((error) => error.message).join(', ');
    }

    // Duplicate database entries
    if (err.name === 'SequelizeUniqueConstraintError') {
        statusCode = 409;
        message = 'A record with this information already exists.';
    }

    // Foreign key constraint errors
    if (err.name === 'SequelizeForeignKeyConstraintError') {
        statusCode = 400;
        message = 'Invalid reference to a related record.';
    }

    // Invalid JSON request body
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        statusCode = 400;
        message = 'Invalid JSON request body.';
    }

    // Do not expose internal errors in production
    if (statusCode >= 500 && process.env.NODE_ENV === 'production') {
        message = 'Internal server error.';
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorHandler;