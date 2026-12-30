
'use strict';

module.exports = (sequelize, DataTypes) => {
    const Notification = sequelize.define('Notification', {
        id: {
            type: DataTypes.BIGINT,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },

        company_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },

        user_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },

        title: {
            type: DataTypes.STRING(150),
            allowNull: false
        },

        message: {
            type: DataTypes.TEXT,
            allowNull: false
        },

        type: {
            type: DataTypes.STRING(30),
            allowNull: false,
            validate: {
                isIn: [['ACTIVITY', 'TASK', 'GRANT', 'GRANT_REQUEST']]
            }
        },

        related_id: {
            type: DataTypes.BIGINT,
            allowNull: true
        },

        is_read: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false
        }
    }, {
        tableName: 'notifications',
        timestamps: false
    });

    Notification.associate = (models) => {
    Notification.belongsTo(models.User, {
        foreignKey: 'user_id',
        as: 'user'
    });

    Notification.belongsTo(models.Company, {
        foreignKey: 'company_id',
        as: 'company'
    });
};

    return Notification;
};
