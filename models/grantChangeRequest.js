'use strict';

module.exports = (sequelize, DataTypes) => {
    const GrantChangeRequest = sequelize.define('GrantChangeRequest', {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true
        },
        company_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        grant_id: {
            type: DataTypes.BIGINT,
            allowNull: true
        },
        requested_by: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        reviewed_by: {
            type: DataTypes.BIGINT,
            allowNull: true
        },
        action: {
            type: DataTypes.STRING(20),
            allowNull: false,
            validate: { isIn: [['UPDATE', 'DELETE']] }
        },
        requested_data: {
            type: DataTypes.JSONB,
            allowNull: true
        },
        reason: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        status: {
            type: DataTypes.STRING(20),
            allowNull: false,
            defaultValue: 'PENDING',
            validate: { isIn: [['PENDING', 'APPROVED', 'REJECTED']] }
        },
        reviewed_at: {
            type: DataTypes.DATE,
            allowNull: true
        }
    }, {
        tableName: 'grant_change_requests',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    });

    GrantChangeRequest.associate = (models) => {
        GrantChangeRequest.belongsTo(models.Company, {
            foreignKey: 'company_id',
            as: 'company'
        });
        GrantChangeRequest.belongsTo(models.Grant, {
            foreignKey: 'grant_id',
            as: 'grant'
        });
        GrantChangeRequest.belongsTo(models.User, {
            foreignKey: 'requested_by',
            as: 'requester'
        });
        GrantChangeRequest.belongsTo(models.User, {
            foreignKey: 'reviewed_by',
            as: 'reviewer'
        });
    };

    return GrantChangeRequest;
};
