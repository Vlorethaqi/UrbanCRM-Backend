
'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Business extends Model {
        static associate(models) {
            Business.belongsTo(models.Company, {
                foreignKey: 'company_id',
                as: 'company'
            });

            Business.belongsTo(models.User, {
                foreignKey: 'created_by',
                as: 'creator'
            });

            Business.hasMany(models.Contact, {
                foreignKey: 'business_id',
                as: 'contacts'
            });

            Business.belongsToMany(models.User, {
                through: models.BusinessUser,
                foreignKey: 'business_id',
                otherKey: 'user_id',
                as: 'authorizedUsers'
            });
        }
    }

    Business.init(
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
            name: {
                type: DataTypes.STRING(200),
                allowNull: false
            },
            business_number: DataTypes.STRING(50),
            sector: DataTypes.STRING(100),
            municipality: DataTypes.STRING(100),
            business_size: DataTypes.STRING(50),
            status: {
                type: DataTypes.STRING(30),
                allowNull: false,
                defaultValue: 'PROSPECT'
            },
            lead_source: DataTypes.STRING(50),
            description: DataTypes.TEXT,
            created_by: DataTypes.BIGINT
        },
        {
            sequelize,
            modelName: 'Business',
            tableName: 'businesses',
            timestamps: true,
            createdAt: 'created_at',
            updatedAt: 'updated_at'
        }
    );

    return Business;
};
