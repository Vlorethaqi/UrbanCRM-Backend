'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('grant_change_requests', {
            id: {
                type: Sequelize.BIGINT,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
            },
            company_id: {
                type: Sequelize.BIGINT,
                allowNull: false,
                references: { model: 'companies', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            grant_id: {
                type: Sequelize.BIGINT,
                allowNull: true,
                references: { model: 'grants', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL'
            },
            requested_by: {
                type: Sequelize.BIGINT,
                allowNull: false,
                references: { model: 'users', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            reviewed_by: {
                type: Sequelize.BIGINT,
                allowNull: true,
                references: { model: 'users', key: 'id' },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL'
            },
            action: {
                type: Sequelize.STRING(20),
                allowNull: false
            },
            requested_data: {
                type: Sequelize.JSONB,
                allowNull: true
            },
            reason: {
                type: Sequelize.TEXT,
                allowNull: false
            },
            status: {
                type: Sequelize.STRING(20),
                allowNull: false,
                defaultValue: 'PENDING'
            },
            reviewed_at: { type: Sequelize.DATE, allowNull: true },
            created_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },
            updated_at: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            }
        });

        await queryInterface.addConstraint('grant_change_requests', {
            fields: ['action'],
            type: 'check',
            where: { action: ['UPDATE', 'DELETE'] },
            name: 'grant_change_requests_action_check'
        });

        await queryInterface.addConstraint('grant_change_requests', {
            fields: ['status'],
            type: 'check',
            where: { status: ['PENDING', 'APPROVED', 'REJECTED'] },
            name: 'grant_change_requests_status_check'
        });

        await queryInterface.addIndex('grant_change_requests', ['company_id', 'status']);
        await queryInterface.addIndex('grant_change_requests', ['requested_by']);
    },

    async down(queryInterface) {
        await queryInterface.dropTable('grant_change_requests');
    }
};
