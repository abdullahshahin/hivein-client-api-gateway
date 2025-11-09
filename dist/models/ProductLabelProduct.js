"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductLabelProduct junction model
class ProductLabelProduct extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // This is a junction table, associations are handled by the main models
    }
}
ProductLabelProduct.init({
    product_label_id: {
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
    modelName: 'ProductLabelProduct',
    tableName: 'ec_product_label_products',
    timestamps: false,
    indexes: [
        {
            name: 'ec_product_label_products_product_label_id_index',
            fields: ['product_label_id']
        },
        {
            name: 'ec_product_label_products_product_id_index',
            fields: ['product_id']
        }
    ]
});
exports.default = ProductLabelProduct;
