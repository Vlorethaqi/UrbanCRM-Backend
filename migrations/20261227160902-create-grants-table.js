
'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('grants', {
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
            title: {
                type: Sequelize.STRING(200),
                allowNull: false
            },
            funding_institution: {
                type: Sequelize.STRING(200),
                allowNull: false
            },
            description: {
                type: Sequelize.TEXT
            },
            eligibility_criteria: {
                type: Sequelize.TEXT
            },
            min_amount: {
                type: Sequelize.DECIMAL(12, 2)
            },
            max_amount: {
                type: Sequelize.DECIMAL(12, 2)
            },
            eligible_sectors: {
                type: Sequelize.JSONB,
                allowNull: true
            },
            open_date: {
                type: Sequelize.DATEONLY
            },
            deadline: {
                type: Sequelize.DATEONLY
            },
            status: {
                type: Sequelize.STRING(30),
                allowNull: false,
                defaultValue: 'UPCOMING'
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

        await queryInterface.addConstraint('grants', {
            fields: ['status'],
            type: 'check',
            where: {
                status: ['UPCOMING', 'OPEN', 'CLOSED']
            },
            name: 'grants_status_check'
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable('grants');
    }
};
