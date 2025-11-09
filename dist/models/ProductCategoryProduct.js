"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductCategoryProduct junction model
class ProductCategoryProduct extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // This is a junction table, associations are handled by the main models
    }
}
ProductCategoryProduct.init({
    category_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        primaryKey: true,
    },
    product_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        primaryKey: true,
    },
}, {
    sequelize: database_1.sequelize,
    modelName: 'ProductCategoryProduct',
    tableName: 'ec_product_category_product',
    timestamps: false,
    indexes: [
        {
            name: 'ec_product_category_product_category_id_index',
            fields: ['category_id']
        },
        {
            name: 'ec_product_category_product_product_id_index',
            fields: ['product_id']
        }
    ]
});
exports.default = ProductCategoryProduct;
