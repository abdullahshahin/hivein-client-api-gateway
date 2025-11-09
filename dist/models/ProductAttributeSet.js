"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductAttributeSet model
class ProductAttributeSet extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // ProductAttributeSet has many ProductAttributes
        ProductAttributeSet.hasMany(models.ProductAttribute, {
            foreignKey: 'attribute_set_id',
            as: 'attributes'
        });
    }
}
ProductAttributeSet.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    title: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: false,
    },
    slug: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: true,
    },
    display_layout: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: false,
        defaultValue: 'swatch_dropdown',
    },
    is_searchable: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 1,
    },
    is_comparable: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 1,
    },
    is_use_in_product_listing: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    status: {
        type: sequelize_1.DataTypes.STRING(60),
        allowNull: false,
        defaultValue: 'published',
    },
    order: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    use_image_from_product_variation: {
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
    modelName: 'ProductAttributeSet',
    tableName: 'ec_product_attribute_sets',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});
exports.default = ProductAttributeSet;
