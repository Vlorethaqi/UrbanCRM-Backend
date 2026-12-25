'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('businesses', {
            id: {
                type: Sequelize.BIGINT,
                autoIncrement: true,
                primaryKey: true,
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
            name: {
                type: Sequelize.STRING(200),
                allowNull: false
            },
            business_number: {
                type: Sequelize.STRING(50)
            },
            sector: {
                type: Sequelize.STRING(100)
            },
            municipality: {
                type: Sequelize.STRING(100)
            },
            business_size: {
                type: Sequelize.STRING(50)
            },
            status: {
                type: Sequelize.STRING(30),
                allowNull: false,
                defaultValue: 'PROSPECT'
            },
            lead_source: {
                type: Sequelize.STRING(50)
            },
            description: {
                type: Sequelize.TEXT
            },
            created_by: {
                type: Sequelize.BIGINT,
                references: {
                    model: 'users',
                    key: 'id'
                },
                onUpdate: 'CASCADE',
                onDelete: 'SET NULL'
            },
            created_at: {
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            },
            updated_at: {
                type: Sequelize.DATE,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
            }
        });

        await queryInterface.addConstraint('businesses', {
            fields: ['company_id', 'business_number'],
            type: 'unique',
            name: 'businesses_company_business_number_unique'
        });

        await queryInterface.addConstraint('businesses', {
            fields: ['status'],
            type: 'check',
            where: {
                status: ['PROSPECT', 'ACTIVE', 'INACTIVE']
            },
            name: 'businesses_status_check'
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable('businesses');
    }
};