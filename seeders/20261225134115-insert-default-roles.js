'use strict';

module.exports = {
    async up(queryInterface) {
        await queryInterface.bulkInsert('roles', [
            {
                name: 'SUPER_ADMIN',
                description: 'Full system access',
                created_at: new Date()
            },
            {
                name: 'ADMIN',
                description: 'Company administrator',
                created_at: new Date()
            },
            {
                name: 'EMPLOYEE',
                description: 'Company employee',
                created_at: new Date()
            },
            {
                name: 'CLIENT',
                description: 'Client portal user',
                created_at: new Date()
            },
            {
                name: 'PARTNER',
                description: 'Partner portal user',
                created_at: new Date()
            }
        ]);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete('roles', null, {});
    }
};