
'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.addColumn('users', 'referral_code', {
            type: Sequelize.STRING(30),
            allowNull: true,
            unique: true
        });
    },

    async down(queryInterface) {
        await queryInterface.removeColumn('users', 'referral_code');
    }
};
