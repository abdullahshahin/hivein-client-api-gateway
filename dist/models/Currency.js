"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// Currency model
class Currency extends sequelize_1.Model {
    // Define associations if needed
    static associate(models) {
        // No direct associations for currencies yet
        // Future: Currency.hasMany(models.Order, { foreignKey: 'currency_id' });
    }
}
Currency.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    title: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: false,
    },
    symbol: {
        type: sequelize_1.DataTypes.STRING(10),
        allowNull: false,
    },
    is_prefix_symbol: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    decimals: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: true,
        defaultValue: 0,
    },
    order: {
        type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
        defaultValue: 0,
    },
    is_default: {
        type: sequelize_1.DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
    exchange_rate: {
        type: sequelize_1.DataTypes.DOUBLE,
        allowNull: false,
        defaultValue: 1,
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
    modelName: 'Currency',
    tableName: 'ec_currencies',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            name: 'ec_currencies_is_default_index',
            fields: ['is_default']
        },
        {
            name: 'ec_currencies_order_index',
            fields: ['order']
        }
    ]
});
exports.default = Currency;
