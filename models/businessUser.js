
'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class BusinessUser extends Model {
        static associate(models) {
            BusinessUser.belongsTo(models.User, {
                foreignKey: 'user_id',
                as: 'user'
            });

            BusinessUser.belongsTo(models.Business, {
                foreignKey: 'business_id',
                as: 'business'
            });

            BusinessUser.belongsTo(models.User, {
                foreignKey: 'granted_by',
                as: 'grantor'
            });
        }
    }

    BusinessUser.init(
        {
            id: {
                type: DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true
            },
            user_id: {
                type: DataTypes.BIGINT,
                allowNull: false
            },
            business_id: {
                type: DataTypes.BIGINT,
                allowNull: false
            },
            access_level: {
                type: DataTypes.STRING(30),
                allowNull: false,
                defaultValue: 'VIEWER',
                validate: {
                    isIn: [['OWNER', 'MANAGER', 'VIEWER']]
                }
            },
            granted_by: {
                type: DataTypes.BIGINT,
                allowNull: true
            }
        },
        {
            sequelize,
            modelName: 'BusinessUser',
            tableName: 'business_users',
            timestamps: true,
            createdAt: 'created_at',
            updatedAt: 'updated_at'
        }
    );

    return BusinessUser;
};
