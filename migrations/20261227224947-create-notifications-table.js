
'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('notifications', {
            id: {
                type: Sequelize.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false
            },

            company_id: {
                type: Sequelize.BIGINT,
                allowNull: false,
                references: {
                    model: 'companies',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },

            user_id: {
                type: Sequelize.BIGINT,
                allowNull: false,
                references: {
                    model: 'users',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },

            title: {
                type: Sequelize.STRING(150),
                allowNull: false
            },

            message: {
                type: Sequelize.TEXT,
                allowNull: false
            },

            type: {
                type: Sequelize.STRING(30),
                allowNull: false
            },

            related_id: {
                type: Sequelize.BIGINT,
                allowNull: true
            },

            is_read: {
                type: Sequelize.BOOLEAN,
                allowNull: false,
                defaultValue: false
            },

            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            }
        });

        await queryInterface.addIndex('notifications', ['company_id']);
        await queryInterface.addIndex('notifications', ['user_id']);
        await queryInterface.addIndex('notifications', ['type']);
        await queryInterface.addIndex('notifications', ['is_read']);
    },

    async down(queryInterface) {
        await queryInterface.dropTable('notifications');
    }
};
