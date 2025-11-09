"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductVariationItem model
class ProductVariationItem extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // ProductVariationItem belongs to ProductAttribute
        ProductVariationItem.belongsTo(models.ProductAttribute, {
            foreignKey: 'attribute_id',
            as: 'attribute'
        });
        // ProductVariationItem belongs to ProductVariation
        ProductVariationItem.belongsTo(models.ProductVariation, {
            foreignKey: 'variation_id',
            as: 'variation'
        });
    }
}
ProductVariationItem.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    attribute_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
    },
    variation_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
    },
}, {
    sequelize: database_1.sequelize,
    modelName: 'ProductVariationItem',
    tableName: 'ec_product_variation_items',
    timestamps: false,
    indexes: [
        {
            name: 'attribute_variation_index',
            fields: ['attribute_id', 'variation_id']
        }
    ]
});
exports.default = ProductVariationItem;
