'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Opportunity extends Model {
        static associate(models) {
            Opportunity.belongsTo(models.Company, {
                foreignKey: 'company_id',
                as: 'company'
            });

            Opportunity.belongsTo(models.Business, {
                foreignKey: 'business_id',
                as: 'business'
            });

            Opportunity.belongsTo(models.Contact, {
                foreignKey: 'contact_id',
                as: 'contact'
            });

            Opportunity.belongsTo(models.User, {
                foreignKey: 'assigned_to',
                as: 'assignee'
            });

            Opportunity.belongsTo(models.User, {
                foreignKey: 'created_by',
                as: 'creator'
            });
        }
    }

    Opportunity.init(
        {
            id: {
                type: DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true
            },
            company_id: {
                type: DataTypes.BIGINT,
                allowNull: false
            },
            business_id: {
                type: DataTypes.BIGINT,
                allowNull: false
            },
            contact_id: {
                type: DataTypes.BIGINT,
                allowNull: true
            },
            assigned_to: {
                type: DataTypes.BIGINT,
                allowNull: true
            },
            created_by: {
                type: DataTypes.BIGINT,
                allowNull: false
            },
            title: {
                type: DataTypes.STRING(150),
                allowNull: false
            },
            description: DataTypes.TEXT,
            amount: {
                type: DataTypes.DECIMAL(12, 2),
                allowNull: false,
                defaultValue: 0
            },
            currency: {
                type: DataTypes.STRING(3),
                allowNull: false,
                defaultValue: 'EUR'
            },
            stage: {
                type: DataTypes.ENUM(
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
            expected_close_date: DataTypes.DATE
        },
        {
            sequelize,
            modelName: 'Opportunity',
            tableName: 'opportunities',
            timestamps: true,
            createdAt: 'created_at',
            updatedAt: 'updated_at'
        }
    );

    return Opportunity;
};