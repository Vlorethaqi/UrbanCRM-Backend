
'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        // Add SMS and OTHER to the existing activity types.
        await queryInterface.sequelize.query(`
            ALTER TYPE "enum_activities_type"
            ADD VALUE IF NOT EXISTS 'SMS';
        `);

        await queryInterface.sequelize.query(`
            ALTER TYPE "enum_activities_type"
            ADD VALUE IF NOT EXISTS 'OTHER';
        `);

        // Store the actual date and time of the communication.
        await queryInterface.addColumn('activities', 'occurred_at', {
            type: Sequelize.DATE,
            allowNull: true
        });
    },

    async down(queryInterface) {
        await queryInterface.removeColumn('activities', 'occurred_at');

        // PostgreSQL does not support safely removing individual
        // values from an existing ENUM type.
    }
};
