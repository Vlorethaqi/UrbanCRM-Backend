'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Company extends Model {
        static associate(models) {
            Company.hasMany(models.User, {
                foreignKey: 'company_id',
                as: 'users'
            });

            Company.hasMany(models.Business, {
                foreignKey: 'company_id',
                as: 'businesses'
            });
        }
    }

    Company.init(
        {
            id: {
                type: DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true
            },
            name: {
                type: DataTypes.STRING(150),
                allowNull: false
            },
            email: {
                type: DataTypes.STRING(150),
                unique: true
            },
            phone: DataTypes.STRING(30),
            address: DataTypes.STRING(255)
        },
        {
            sequelize,
            modelName: 'Company',
            tableName: 'companies',
            timestamps: true,
            createdAt: 'created_at',
            updatedAt: 'updated_at'
        }
    );

    return Company;
};