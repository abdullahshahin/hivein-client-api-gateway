"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductVariation model
class ProductVariation extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // ProductVariation belongs to Product (variant product)
        ProductVariation.belongsTo(models.Product, {
            foreignKey: 'product_id',
            as: 'product'
        });
        // ProductVariation belongs to Product (configurable product)
        ProductVariation.belongsTo(models.Product, {
            foreignKey: 'configurable_product_id',
            as: 'configurableProduct'
        });
        // ProductVariation has many ProductVariationItems
        ProductVariation.hasMany(models.ProductVariationItem, {
            foreignKey: 'variation_id',
            as: 'variationItems'
        });
    }
}
ProductVariation.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    product_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: true,
    },
    configurable_product_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
    },
    is_default: {
        type: sequelize_1.DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0,
    },
}, {
    sequelize: database_1.sequelize,
    modelName: 'ProductVariation',
    tableName: 'ec_product_variations',
    timestamps: false,
    indexes: [
        {
            name: 'ec_product_variations_product_id_configurable_product_id_unique',
            fields: ['product_id', 'configurable_product_id'],
            unique: true
        },
        {
            name: 'configurable_product_index',
            fields: ['product_id', 'configurable_product_id']
        }
    ]
});
exports.default = ProductVariation;
