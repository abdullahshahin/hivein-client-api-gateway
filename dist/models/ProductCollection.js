"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductCollection model
class ProductCollection extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // ProductCollection belongs to many Products
        ProductCollection.belongsToMany(models.Product, {
            through: models.ProductCollectionProduct,
            foreignKey: 'product_collection_id',
            otherKey: 'product_id',
            as: 'products'
        });
    }
}
ProductCollection.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: false,
    },
    slug: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.STRING(400),
        allowNull: true,
    },
    image: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    status: {
        type: sequelize_1.DataTypes.STRING(60),
        allowNull: false,
        defaultValue: 'published',
    },
    is_featured: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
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
    modelName: 'ProductCollection',
    tableName: 'ec_product_collections',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});
exports.default = ProductCollection;
