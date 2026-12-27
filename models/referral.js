
'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Referral extends Model {
        static associate(models) {
            Referral.belongsTo(models.Company, {
                foreignKey: 'company_id',
                as: 'company'
            });

            Referral.belongsTo(models.User, {
                foreignKey: 'partner_id',
                as: 'partner'
            });

            Referral.belongsTo(models.Business, {
                foreignKey: 'business_id',
                as: 'business'
            });
        }
    }

    Referral.init({
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true
        },

        company_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },

        partner_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },

        business_id: {
            type: DataTypes.BIGINT,
            allowNull: true
        },

        business_name: {
            type: DataTypes.STRING(150),
            allowNull: false,
            validate: {
                notEmpty: true
            }
        },

        contact_name: {
            type: DataTypes.STRING(150),
            allowNull: true
        },

        contact_email: {
            type: DataTypes.STRING(150),
            allowNull: true,
            validate: {
                isEmail: true
            }
        },

        contact_phone: {
            type: DataTypes.STRING(30),
            allowNull: true
        },

        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },

        status: {
            type: DataTypes.STRING(30),
            allowNull: false,
            defaultValue: 'PENDING',
            validate: {
                isIn: [['PENDING', 'CONTACTED', 'CONVERTED', 'REJECTED']]
            }
        }
    }, {
        sequelize,
        modelName: 'Referral',
        tableName: 'referrals',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    });

    return Referral;
};
