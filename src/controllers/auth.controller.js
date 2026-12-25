'use strict';

const authService = require('../services/auth.service');

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const result = await authService.login(email, password);

        if (!result) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Login successful.',
            data: result
        });

    } catch (error) {
        console.error('Login error:', error);

        res.status(500).json({
            success: false,
            message: 'Internal server error.'
        });
    }
};

module.exports = {
    login
};