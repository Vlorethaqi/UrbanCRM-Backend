'use strict';

const bcrypt = require('bcrypt');
const { Company, User, Role } = require('../../models');

const listCompanies = async () => {
    return Company.findAll({
        attributes: ['id', 'name', 'email', 'phone', 'address', 'created_at'],
        order: [['name', 'ASC']]
    });
};

const createCompany = async (data) => {
    const name = data.name?.trim();
    const adminFirstName = data.admin?.first_name?.trim();
    const adminLastName = data.admin?.last_name?.trim();
    const adminEmail = data.admin?.email?.trim().toLowerCase();
    const adminPassword = data.admin?.password;

    if (!name || !adminFirstName || !adminLastName || !adminEmail || typeof adminPassword !== 'string' || !adminPassword) {
        const error = new Error('Company name and initial administrator details are required.');
        error.statusCode = 400;
        throw error;
    }

    if (adminPassword.length < 8) {
        const error = new Error('Administrator password must contain at least 8 characters.');
        error.statusCode = 400;
        throw error;
    }

    const existingAdmin = await User.findOne({ where: { email: adminEmail } });
    if (existingAdmin) {
        const error = new Error('An account with this administrator email already exists.');
        error.statusCode = 409;
        throw error;
    }

    const adminRole = await Role.findOne({ where: { name: 'ADMIN' } });
    if (!adminRole) {
        const error = new Error('ADMIN role was not found. Run the role seeder first.');
        error.statusCode = 500;
        throw error;
    }

    try {
        return await Company.sequelize.transaction(async (transaction) => {
            const company = await Company.create({
                name,
                email: data.email?.trim().toLowerCase() || null,
                phone: data.phone?.trim() || null,
                address: data.address?.trim() || null
            }, { transaction });

            const admin = await User.create({
                company_id: company.id,
                role_id: adminRole.id,
                first_name: adminFirstName,
                last_name: adminLastName,
                email: adminEmail,
                password_hash: await bcrypt.hash(adminPassword, 12),
                phone: data.admin.phone?.trim() || null,
                is_active: true
            }, { transaction });

            return {
                company,
                administrator: {
                    id: admin.id,
                    first_name: admin.first_name,
                    last_name: admin.last_name,
                    email: admin.email,
                    role: 'ADMIN'
                }
            };
        });
    } catch (error) {
        if (error.name === 'SequelizeUniqueConstraintError') {
            const conflict = new Error('A company with this email already exists.');
            conflict.statusCode = 409;
            throw conflict;
        }
        throw error;
    }
};

const updateCompany = async (companyId, data) => {
    const company = await Company.findByPk(companyId);
    if (!company) return null;

    await company.update({
        name: data.name !== undefined ? data.name.trim() : company.name,
        email: data.email !== undefined ? (data.email?.trim().toLowerCase() || null) : company.email,
        phone: data.phone !== undefined ? (data.phone?.trim() || null) : company.phone,
        address: data.address !== undefined ? (data.address?.trim() || null) : company.address
    });

    return company;
};

module.exports = { listCompanies, createCompany, updateCompany };
