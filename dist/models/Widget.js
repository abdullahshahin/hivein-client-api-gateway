"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// Widget model
class Widget extends sequelize_1.Model {
    // Define associations if needed
    static associate(models) {
        // No associations for widgets
    }
}
Widget.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    widget_id: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: false,
    },
    sidebar_id: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: false,
    },
    theme: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: false,
    },
    position: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    data: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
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
    modelName: 'Widget',
    tableName: 'widgets',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});
exports.default = Widget;
