"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductCrossSaleRelation model
class ProductCrossSaleRelation extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // ProductCrossSaleRelation belongs to Product (from)
        ProductCrossSaleRelation.belongsTo(models.Product, {
            foreignKey: 'from_product_id',
            as: 'fromProduct'
        });
        // ProductCrossSaleRelation belongs to Product (to)
        ProductCrossSaleRelation.belongsTo(models.Product, {
            foreignKey: 'to_product_id',
            as: 'toProduct'
        });
    }
}
ProductCrossSaleRelation.init({
    from_product_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        primaryKey: true,
    },
    to_product_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        primaryKey: true,
    },
    is_variant: {
        type: sequelize_1.DataTypes.TINYINT(),
        allowNull: false,
        defaultValue: 0,
    },
    price: {
        type: sequelize_1.DataTypes.DECIMAL(15, 2),
        allowNull: true,
        defaultValue: 0.00,
    },
    price_type: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: false,
        defaultValue: 'fixed',
    },
    apply_to_all_variations: {
        type: sequelize_1.DataTypes.TINYINT(),
        allowNull: false,
        defaultValue: 1,
    },
}, {
    sequelize: database_1.sequelize,
    modelName: 'ProductCrossSaleRelation',
    tableName: 'ec_product_cross_sale_relations',
    timestamps: false,
    indexes: [
        {
            name: 'ec_product_cross_sale_relations_from_product_id_index',
            fields: ['from_product_id']
        },
        {
            name: 'ec_product_cross_sale_relations_to_product_id_index',
            fields: ['to_product_id']
        }
    ]
});
exports.default = ProductCrossSaleRelation;
