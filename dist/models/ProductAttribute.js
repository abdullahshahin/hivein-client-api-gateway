"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductAttribute model
class ProductAttribute extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // ProductAttribute belongs to ProductAttributeSet
        ProductAttribute.belongsTo(models.ProductAttributeSet, {
            foreignKey: 'attribute_set_id',
            as: 'attributeSet'
        });
    }
}
ProductAttribute.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    attribute_set_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
    },
    title: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: false,
    },
    slug: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: true,
    },
    color: {
        type: sequelize_1.DataTypes.STRING(50),
        allowNull: true,
    },
    image: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: true,
    },
    is_default: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    order: {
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
    modelName: 'ProductAttribute',
    tableName: 'ec_product_attributes',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            name: 'attribute_set_status_index',
            fields: ['attribute_set_id']
        }
    ]
});
exports.default = ProductAttribute;
