"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductCollectionProduct junction model
class ProductCollectionProduct extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // This is a junction table, associations are handled by the main models
    }
}
ProductCollectionProduct.init({
    product_collection_id: {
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
    modelName: 'ProductCollectionProduct',
    tableName: 'ec_product_collection_products',
    timestamps: false,
    indexes: [
        {
            name: 'ec_product_collection_products_product_collection_id_index',
            fields: ['product_collection_id']
        },
        {
            name: 'ec_product_collection_products_product_id_index',
            fields: ['product_id']
        }
    ]
});
exports.default = ProductCollectionProduct;
