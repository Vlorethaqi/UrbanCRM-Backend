
'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class User extends Model {
        static associate(models) {
            User.belongsTo(models.Company, {
                foreignKey: 'company_id',
                as: 'company'
            });

            User.belongsTo(models.Role, {
                foreignKey: 'role_id',
                as: 'role'
            });

            User.hasMany(models.Business, {
                foreignKey: 'created_by',
                as: 'createdBusinesses'
            });

            User.belongsToMany(models.Business, {
                through: models.BusinessUser,
                foreignKey: 'user_id',
                otherKey: 'business_id',
                as: 'accessibleBusinesses'
            });
        }
    }

    User.init(
        {
            id: {
                type: DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true
            },
            company_id: DataTypes.BIGINT,
            role_id: {
                type: DataTypes.BIGINT,
                allowNull: false
            },
            first_name: {
                type: DataTypes.STRING(100),
                allowNull: false
            },
            last_name: {
                type: DataTypes.STRING(100),
                allowNull: false
            },
            email: {
                type: DataTypes.STRING(150),
                allowNull: false,
                unique: true
            },
            password_hash: {
                type: DataTypes.STRING(255),
                allowNull: false
            },
            phone: DataTypes.STRING(30),

            job_title: {
                type: DataTypes.STRING(120),
                allowNull: true
            },

            permissions: {
                type: DataTypes.JSONB,
                allowNull: false,
                defaultValue: {}
            },

            referral_code: {
                type: DataTypes.STRING(30),
                allowNull: true,
                unique: true
            },

            is_active: {
                type: DataTypes.BOOLEAN,
                defaultValue: true
            }
        },
        {
            sequelize,
            modelName: 'User',
            tableName: 'users',
            timestamps: true,
            createdAt: 'created_at',
            updatedAt: 'updated_at'
        }
    );

    return User;
};
