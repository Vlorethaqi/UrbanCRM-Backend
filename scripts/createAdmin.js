'use strict';

require('dotenv').config();

const bcrypt = require('bcrypt');
const { Company, User, Role } = require('../models');

async function createAdmin() {
    try {
        const {
            ADMIN_EMAIL,
            ADMIN_PASSWORD,
            COMPANY_NAME
        } = process.env;

        if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !COMPANY_NAME) {
            throw new Error(
                'ADMIN_EMAIL, ADMIN_PASSWORD and COMPANY_NAME are required.'
            );
        }

        if (ADMIN_PASSWORD.length < 12) {
            throw new Error('Admin password must have at least 12 characters.');
        }

        const role = await Role.findOne({
            where: { name: 'ADMIN' }
        });

        if (!role) {
            throw new Error('ADMIN role does not exist.');
        }

        const [company] = await Company.findOrCreate({
            where: { name: COMPANY_NAME },
            defaults: { name: COMPANY_NAME }
        });

        const existingUser = await User.findOne({
            where: { email: ADMIN_EMAIL }
        });

        if (existingUser) {
            throw new Error('A user with this email already exists.');
        }

        const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);

        const admin = await User.create({
            company_id: company.id,
            role_id: role.id,
            first_name: 'System',
            last_name: 'Administrator',
            email: ADMIN_EMAIL,
            password_hash: passwordHash,
            is_active: true
        });

        console.log('Admin user created successfully!');
        console.log(`Email: ${admin.email}`);
        console.log(`Company: ${company.name}`);

    } catch (error) {
        console.error('Admin creation failed:', error.message);
        process.exitCode = 1;

    } finally {
        await require('../models').sequelize.close();
    }
}

createAdmin();