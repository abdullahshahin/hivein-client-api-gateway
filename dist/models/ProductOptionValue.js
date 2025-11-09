"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductOptionValue model
class ProductOptionValue extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // ProductOptionValue belongs to ProductOption
        ProductOptionValue.belongsTo(models.ProductOption, {
            foreignKey: 'option_id',
            as: 'option'
        });
    }
}
ProductOptionValue.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    option_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        comment: 'option id',
    },
    option_value: {
        type: sequelize_1.DataTypes.TEXT('tiny'),
        allowNull: true,
        comment: 'option value',
    },
    affect_price: {
        type: sequelize_1.DataTypes.DOUBLE,
        allowNull: true,
        comment: 'value of price of this option affect',
    },
    order: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 9999,
    },
    affect_type: {
        type: sequelize_1.DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0,
        comment: '0. fixed 1. percent',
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
    modelName: 'ProductOptionValue',
    tableName: 'ec_option_value',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});
exports.default = ProductOptionValue;
