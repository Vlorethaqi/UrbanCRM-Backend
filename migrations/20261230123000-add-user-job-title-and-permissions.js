'use strict';

const defaultEmployeePermissions = {
    dashboard: ['view'],
    businesses: ['view'],
    contacts: ['view'],
    activities: ['view'],
    opportunities: ['view'],
    grants: ['view']
};

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('users', 'job_title', {
            type: Sequelize.STRING(120),
            allowNull: true
        });

        await queryInterface.addColumn('users', 'permissions', {
            type: Sequelize.JSONB,
            allowNull: false,
            defaultValue: {}
        });

        await queryInterface.sequelize.query(
            `UPDATE users
             SET permissions = '${JSON.stringify(defaultEmployeePermissions)}'::jsonb
             FROM roles
             WHERE users.role_id = roles.id
               AND roles.name = 'EMPLOYEE'`
        );
    },

    async down(queryInterface) {
        await queryInterface.removeColumn('users', 'permissions');
        await queryInterface.removeColumn('users', 'job_title');
    }
};
