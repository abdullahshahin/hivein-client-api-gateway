"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// Announcement model
class Announcement extends sequelize_1.Model {
    // Define associations if needed
    static associate(models) {
        // No direct associations for announcements
    }
}
Announcement.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: false,
    },
    content: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: false,
    },
    has_action: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
    action_label: {
        type: sequelize_1.DataTypes.STRING(60),
        allowNull: true,
    },
    action_url: {
        type: sequelize_1.DataTypes.STRING(400),
        allowNull: true,
    },
    action_open_new_tab: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
    dismissible: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
    start_date: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    end_date: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    is_active: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    created_at: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    updated_at: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
}, {
    sequelize: database_1.sequelize,
    modelName: 'Announcement',
    tableName: 'announcements',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            name: 'announcements_is_active_index',
            fields: ['is_active']
        },
        {
            name: 'announcements_start_date_index',
            fields: ['start_date']
        },
        {
            name: 'announcements_end_date_index',
            fields: ['end_date']
        }
    ]
});
exports.default = Announcement;
