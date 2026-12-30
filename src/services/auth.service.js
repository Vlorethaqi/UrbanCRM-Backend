
'use strict';

const { User, Role } = require('../../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const login = async (email, password) => {

    // Find user by email
    const user = await User.findOne({
        where: { email },
        include: [
            {
                model: Role,
                as: 'role'
            }
        ]
    });

    // Check if user exists
    if (!user) {
        return null;
    }

    // Check if account is active
    if (!user.is_active) {
        return null;
    }

    // Compare password with stored hash
    const isPasswordValid = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!isPasswordValid) {
        return null;
    }

    // Generate JWT token
    const token = jwt.sign(
        {
            id: user.id,
            company_id: user.company_id,
            role: user.role.name
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        }
    );

    // Return token and safe user information
    return {
        token,
        user: {
            id: user.id,
            first_name: user.first_name,
            last_name: user.last_name,
            email: user.email,
            role: user.role.name,
            company_id: user.company_id,
            job_title: user.job_title,
            permissions: user.permissions || {},
            referral_code: user.role.name === 'PARTNER'
                ? user.referral_code
                : null
        }
    };
};

module.exports = {
    login
};
