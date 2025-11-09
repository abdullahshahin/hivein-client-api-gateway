"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// Ad model
class Ad extends sequelize_1.Model {
    // Define associations if needed
    static associate(models) {
        // No direct associations for ads
    }
}
Ad.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: false,
    },
    expired_at: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    location: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: true,
    },
    key: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: false,
        unique: true,
    },
    image: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    url: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    clicked: {
        type: sequelize_1.DataTypes.BIGINT,
        allowNull: false,
        defaultValue: 0,
    },
    order: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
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
    open_in_new_tab: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
    },
    tablet_image: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    mobile_image: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
}, {
    sequelize: database_1.sequelize,
    modelName: 'Ad',
    tableName: 'ads',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            name: 'ads_key_unique',
            unique: true,
            fields: ['key']
        },
        {
            name: 'ads_status_index',
            fields: ['status']
        },
        {
            name: 'ads_location_index',
            fields: ['location']
        }
    ]
});
exports.default = Ad;
