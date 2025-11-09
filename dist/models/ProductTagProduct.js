"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductTagProduct junction model
class ProductTagProduct extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // This is a junction table, associations are handled by the main models
    }
}
ProductTagProduct.init({
    product_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        primaryKey: true,
    },
    tag_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        primaryKey: true,
    },
}, {
    sequelize: database_1.sequelize,
    modelName: 'ProductTagProduct',
    tableName: 'ec_product_tag_product',
    timestamps: false,
    indexes: [
        {
            name: 'ec_product_tag_product_product_id_index',
            fields: ['product_id']
        },
        {
            name: 'ec_product_tag_product_tag_id_index',
            fields: ['tag_id']
        }
    ]
});
exports.default = ProductTagProduct;
