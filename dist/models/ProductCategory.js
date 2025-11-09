"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductCategory model
class ProductCategory extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // Self-referencing relationship for parent/child categories
        ProductCategory.belongsTo(ProductCategory, {
            foreignKey: 'parent_id',
            as: 'parent'
        });
        ProductCategory.hasMany(ProductCategory, {
            foreignKey: 'parent_id',
            as: 'children'
        });
        // ProductCategory belongs to many Products
        ProductCategory.belongsToMany(models.Product, {
            through: models.ProductCategoryProduct,
            foreignKey: 'category_id',
            otherKey: 'product_id',
            as: 'products'
        });
    }
}
ProductCategory.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: false,
    },
    parent_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT('medium'),
        allowNull: true,
    },
    status: {
        type: sequelize_1.DataTypes.STRING(60),
        allowNull: false,
        defaultValue: 'published',
    },
    order: {
        type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    image: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    is_featured: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    icon: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: true,
    },
    icon_image: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: true,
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
    modelName: 'ProductCategory',
    tableName: 'ec_product_categories',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            name: 'ec_product_categories_parent_id_status_created_at_index',
            fields: ['parent_id', 'status', 'created_at']
        },
        {
            name: 'ec_product_categories_parent_id_status_index',
            fields: ['parent_id', 'status']
        }
    ]
});
exports.default = ProductCategory;
