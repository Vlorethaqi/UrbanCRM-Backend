'use strict';

require('dotenv').config();

const bcrypt = require('bcrypt');
const { User, sequelize } = require('../models');

async function updateAdminPassword() {
    try {
        const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

        if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
            throw new Error('Admin credentials are missing.');
        }

        if (ADMIN_PASSWORD.length < 12) {
            throw new Error('Password must have at least 12 characters.');
        }

        const admin = await User.findOne({
            where: { email: ADMIN_EMAIL }
        });

        if (!admin) {
            throw new Error('Admin user not found.');
        }

        const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);

        await admin.update({
            password_hash: passwordHash
        });

        console.log('Admin password updated successfully!');

    } catch (error) {
        console.error('Password update failed:', error.message);
        process.exitCode = 1;

    } finally {
        await sequelize.close();
    }
}

updateAdminPassword();