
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

module.exports = {
    createClient,
    createPartner
};
