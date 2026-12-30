
'use strict';

const bcrypt = require('bcrypt');

const {
    User,
    Role,
    Business,
    BusinessUser
} = require('../../models');

const createAccount = async ({
    first_name,
    last_name,
    email,
    password,
    phone,
    roleName,
    businessIds,
    companyId,
    createdBy
}) => {
    // Check whether the email is already registered
    const existingUser = await User.findOne({
        where: { email }
    });

    if (existingUser) {
        const error = new Error('An account with this email already exists.');
        error.statusCode = 409;
        throw error;
    }

    // Find the requested role
    const role = await Role.findOne({
        where: { name: roleName }
    });

    if (!role) {
        const error = new Error(`Role ${roleName} was not found.`);
        error.statusCode = 500;
        throw error;
    }

    // Verify that all businesses belong to the current company
    const businesses = await Business.findAll({
        where: {
            id: businessIds,
            company_id: companyId
        }
    });

    if (businesses.length !== businessIds.length) {
        const error = new Error(
            'One or more businesses were not found in your company.'
        );
        error.statusCode = 404;
        throw error;
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create account and business associations atomically
    const result = await User.sequelize.transaction(async (transaction) => {
        const user = await User.create({
            company_id: companyId,
            role_id: role.id,
            first_name,
            last_name,
            email,
            password_hash: passwordHash,
            phone: phone || null,
            is_active: true
        }, { transaction });

        // Generate a unique referral code for partners
        if (roleName === 'PARTNER') {
            const referralCode = `PARTNER-${String(user.id).padStart(6, '0')}`;

            await user.update({
                referral_code: referralCode
            }, { transaction });
        }

        // Link account with selected businesses
        const associations = businessIds.map((businessId, index) => ({
            user_id: user.id,
            business_id: businessId,
            access_level: index === 0 ? 'OWNER' : 'VIEWER',
            granted_by: createdBy
        }));

        await BusinessUser.bulkCreate(associations, { transaction });

        return user;
    });

    return {
        id: result.id,
        first_name: result.first_name,
        last_name: result.last_name,
        email: result.email,
        phone: result.phone,
        role: roleName,
        referral_code: result.referral_code,
        company_id: result.company_id,
        business_ids: businessIds
    };
};

const createClient = async (data) => {
    return createAccount({
        ...data,
        roleName: 'CLIENT'
    });
};

const createPartner = async (data) => {
    return createAccount({
        ...data,
        roleName: 'PARTNER'
    });
};

const getEmployees = async (companyId) => {
    const employeeRole = await Role.findOne({ where: { name: 'EMPLOYEE' } });

    if (!employeeRole) return [];

    return User.findAll({
        where: { company_id: companyId, role_id: employeeRole.id },
        attributes: [
            'id', 'company_id', 'role_id', 'first_name', 'last_name', 'email',
            'phone', 'job_title', 'permissions', 'is_active', 'created_at'
        ],
        order: [['created_at', 'DESC']]
    });
};

const createEmployee = async ({
    first_name,
    last_name,
    email,
    password,
    phone,
    job_title,
    permissions,
    companyId
}) => {
    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await User.findOne({ where: { email: normalizedEmail } });

    if (existingUser) {
        const error = new Error('An account with this email already exists.');
        error.statusCode = 409;
        throw error;
    }

    const role = await Role.findOne({ where: { name: 'EMPLOYEE' } });

    if (!role) {
        const error = new Error('Employee role was not found.');
        error.statusCode = 500;
        throw error;
    }

    const user = await User.create({
        company_id: companyId,
        role_id: role.id,
        first_name: first_name.trim(),
        last_name: last_name.trim(),
        email: normalizedEmail,
        password_hash: await bcrypt.hash(password, 12),
        phone: phone || null,
        job_title: job_title?.trim() || null,
        permissions,
        is_active: true
    });

    return {
        id: user.id,
        company_id: user.company_id,
        role: 'EMPLOYEE',
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        phone: user.phone,
        job_title: user.job_title,
        permissions: user.permissions,
        is_active: user.is_active
    };
};

const updateEmployee = async ({ employeeId, companyId, job_title, permissions, is_active, password }) => {
    const employeeRole = await Role.findOne({ where: { name: 'EMPLOYEE' } });
    if (!employeeRole) return null;

    const user = await User.findOne({
        where: { id: employeeId, company_id: companyId, role_id: employeeRole.id }
    });

    if (!user) return null;

    const updates = {};
    if (job_title !== undefined) updates.job_title = job_title?.trim() || null;
    if (permissions !== undefined) updates.permissions = permissions;
    if (is_active !== undefined) updates.is_active = is_active;
    if (password) updates.password_hash = await bcrypt.hash(password, 12);

    await user.update(updates);

    return {
        id: user.id,
        company_id: user.company_id,
        role: 'EMPLOYEE',
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        phone: user.phone,
        job_title: user.job_title,
        permissions: user.permissions,
        is_active: user.is_active
    };
};

module.exports = {
    createClient,
    createPartner,
    getEmployees,
    createEmployee,
    updateEmployee
};
