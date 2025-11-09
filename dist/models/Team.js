"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// Team model
class Team extends sequelize_1.Model {
    // Define associations if needed
    static associate(models) {
        // No direct associations for teams
    }
}
Team.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: false,
    },
    photo: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: true,
    },
    title: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: true,
    },
    location: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: true,
    },
    socials: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: true,
    },
    status: {
        type: sequelize_1.DataTypes.STRING(60),
        allowNull: false,
        defaultValue: 'published',
    },
    created_at: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    updated_at: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    content: {
        type: sequelize_1.DataTypes.TEXT('long'),
        allowNull: true,
    },
    phone: {
        type: sequelize_1.DataTypes.STRING(15),
        allowNull: true,
    },
    email: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    address: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    website: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    description: {
        type: sequelize_1.DataTypes.STRING(400),
        allowNull: true,
    },
}, {
    sequelize: database_1.sequelize,
    modelName: 'Team',
    tableName: 'teams',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});
exports.default = Team;
