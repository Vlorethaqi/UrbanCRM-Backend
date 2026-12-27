
'use strict';

module.exports = (sequelize, DataTypes) => {
    const Grant = sequelize.define('Grant', {
        id: {
            type: DataTypes.BIGINT,
            autoIncrement: true,
            primaryKey: true
        },
        company_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        title: {
            type: DataTypes.STRING(200),
            allowNull: false
        },
        funding_institution: {
            type: DataTypes.STRING(200),
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        eligibility_criteria: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        min_amount: {
            type: DataTypes.DECIMAL(12, 2),
            allowNull: true
        },
        max_amount: {
            type: DataTypes.DECIMAL(12, 2),
            allowNull: true
        },
        eligible_sectors: {
            type: DataTypes.JSONB,
            allowNull: true
        },
        open_date: {
            type: DataTypes.DATEONLY,
            allowNull: true
        },
        deadline: {
            type: DataTypes.DATEONLY,
            allowNull: true
        },
        status: {
            type: DataTypes.STRING(30),
            allowNull: false,
            defaultValue: 'UPCOMING',
            validate: {
                isIn: [['UPCOMING', 'OPEN', 'CLOSED']]
            }
        },
        created_by: {
            type: DataTypes.BIGINT,
            allowNull: true
        }
    }, {
        tableName: 'grants',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at'
    });

    Grant.associate = (models) => {
        Grant.belongsTo(models.Company, {
            foreignKey: 'company_id',
            as: 'company'
        });

        Grant.belongsTo(models.User, {
            foreignKey: 'created_by',
            as: 'creator'
        });
    };

    return Grant;
};
