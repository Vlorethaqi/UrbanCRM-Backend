
'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Activity extends Model {
        static associate(models) {
            Activity.belongsTo(models.Company, {
                foreignKey: 'company_id',
                as: 'company'
            });

            Activity.belongsTo(models.Business, {
                foreignKey: 'business_id',
                as: 'business'
            });

            Activity.belongsTo(models.Contact, {
                foreignKey: 'contact_id',
                as: 'contact'
            });

            Activity.belongsTo(models.User, {
                foreignKey: 'assigned_to',
                as: 'assignee'
            });

            Activity.belongsTo(models.User, {
                foreignKey: 'created_by',
                as: 'creator'
            });
        }
    }

    Activity.init(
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
            type: {
    type: DataTypes.ENUM(
        'CALL',
        'EMAIL',
        'SMS',
        'MEETING',
        'OTHER',
        'TASK'
    ),
    allowNull: false
            },

            title: {
                type: DataTypes.STRING(150),
                allowNull: false
            },
            description: {
                type: DataTypes.TEXT,
                allowNull: true
            },
            due_date: {
                type: DataTypes.DATE,
                allowNull: true
            },

            occurred_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  
            status: {
                type: DataTypes.ENUM(
                    'PENDING',
                    'IN_PROGRESS',
                    'COMPLETED',
                    'CANCELLED'
                ),
                allowNull: false,
                defaultValue: 'PENDING'
            }
        },
        {
            sequelize,
            modelName: 'Activity',
            tableName: 'activities',
            timestamps: true,
            createdAt: 'created_at',
            updatedAt: 'updated_at'
        }
    );

    return Activity;
};
