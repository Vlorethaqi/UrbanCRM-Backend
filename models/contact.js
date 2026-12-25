'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Contact extends Model {
        static associate(models) {
            Contact.belongsTo(models.Business, {
                foreignKey: 'business_id',
                as: 'business'
            });
        }
    }

    Contact.init(
        {
            id: {
                type: DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true
            },
            business_id: {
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
            position: DataTypes.STRING(100),
            email: DataTypes.STRING(150),
            phone: DataTypes.STRING(30),
            is_primary: {
                type: DataTypes.BOOLEAN,
                defaultValue: false
            }
        },
        {
            sequelize,
            modelName: 'Contact',
            tableName: 'contacts',
            timestamps: true,
            createdAt: 'created_at',
            updatedAt: 'updated_at'
        }
    );

    return Contact;
};