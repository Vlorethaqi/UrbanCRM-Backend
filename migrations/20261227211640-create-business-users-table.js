
'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('business_users', {
            id: {
                type: Sequelize.BIGINT,
                autoIncrement: true,
                primaryKey: true,
                allowNull: false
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
            business_id: {
                type: Sequelize.BIGINT,
                allowNull: false,
                references: {
                    model: 'businesses',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE'
            },
            access_level: {
                type: Sequelize.STRING(30),
                allowNull: false,
                defaultValue: 'VIEWER'
            },
            granted_by: {
                type: Sequelize.BIGINT,
                allowNull: true,
                references: {
                    model: 'users',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL'
            },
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

        await queryInterface.addConstraint('business_users', {
            fields: ['user_id', 'business_id'],
            type: 'unique',
            name: 'business_users_user_business_unique'
        });

        await queryInterface.addConstraint('business_users', {
            fields: ['access_level'],
            type: 'check',
            where: {
                access_level: ['OWNER', 'MANAGER', 'VIEWER']
            },
            name: 'business_users_access_level_check'
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable('business_users');
    }
};
