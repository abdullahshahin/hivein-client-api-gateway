"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductTag model
class ProductTag extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // ProductTag belongs to many Products
        ProductTag.belongsToMany(models.Product, {
            through: models.ProductTagProduct,
            foreignKey: 'tag_id',
            otherKey: 'product_id',
            as: 'products'
        });
    }
}
ProductTag.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.STRING(400),
        allowNull: true,
    },
    status: {
        type: sequelize_1.DataTypes.STRING(60),
        allowNull: false,
        defaultValue: 'published',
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
    modelName: 'ProductTag',
    tableName: 'ec_product_tags',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});
exports.default = ProductTag;
