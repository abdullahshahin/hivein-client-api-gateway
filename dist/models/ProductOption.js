"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductOption model
class ProductOption extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // ProductOption belongs to Product
        ProductOption.belongsTo(models.Product, {
            foreignKey: 'product_id',
            as: 'product'
        });
        // ProductOption has many ProductOptionValues
        ProductOption.hasMany(models.ProductOptionValue, {
            foreignKey: 'option_id',
            as: 'optionValues'
        });
    }
}
ProductOption.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: false,
        comment: 'Name of options',
    },
    option_type: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: true,
        comment: 'option type',
    },
    product_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    order: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 9999,
    },
    required: {
        type: sequelize_1.DataTypes.TINYINT(),
        allowNull: false,
        defaultValue: 0,
        comment: 'Checked if this option is required',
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
    modelName: 'ProductOption',
    tableName: 'ec_options',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});
exports.default = ProductOption;
