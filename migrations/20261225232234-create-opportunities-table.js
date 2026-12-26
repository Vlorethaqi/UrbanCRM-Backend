'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('opportunities', {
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
                onDelete: 'RESTRICT'
            },
            business_id: {
                type: Sequelize.BIGINT,
                allowNull: false,
                references: {
                    model: 'businesses',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'RESTRICT'
            },
            contact_id: {
                type: Sequelize.BIGINT,
                allowNull: true,
                references: {
                    model: 'contacts',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL'
            },
            assigned_to: {
                type: Sequelize.BIGINT,
                allowNull: true,
                references: {
                    model: 'users',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL'
            },
            created_by: {
                type: Sequelize.BIGINT,
                allowNull: false,
                references: {
                    model: 'users',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'RESTRICT'
            },
            title: {
                type: Sequelize.STRING(150),
                allowNull: false
            },
            description: {
                type: Sequelize.TEXT,
                allowNull: true
            },
            amount: {
                type: Sequelize.DECIMAL(12, 2),
                allowNull: false,
                defaultValue: 0
            },
            currency: {
                type: Sequelize.STRING(3),
                allowNull: false,
                defaultValue: 'EUR'
            },
            stage: {
                type: Sequelize.ENUM(
                    'LEAD',
                    'QUALIFICATION',
                    'PROPOSAL',
                    'NEGOTIATION',
                    'WON',
                    'LOST'
                ),
                allowNull: false,
                defaultValue: 'LEAD'
            },
            expected_close_date: {
                type: Sequelize.DATE,
                allowNull: true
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
    },

    async down(queryInterface) {
        await queryInterface.dropTable('opportunities');
        await queryInterface.sequelize.query(
            'DROP TYPE IF EXISTS "enum_opportunities_stage";'
        );
    }
};