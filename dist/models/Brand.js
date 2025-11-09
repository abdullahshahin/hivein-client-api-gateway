"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// Brand model
class Brand extends sequelize_1.Model {
    // Define associations if needed
    static associate(models) {
        // No direct associations for brands yet
        // Future: Brand.hasMany(models.Product, { foreignKey: 'brand_id' });
    }
}
Brand.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.TEXT('medium'),
        allowNull: true,
    },
    website: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    logo: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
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
    modelName: 'Brand',
    tableName: 'ec_brands',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            name: 'ec_brands_status_index',
            fields: ['status']
        },
        {
            name: 'ec_brands_is_featured_index',
            fields: ['is_featured']
        },
        {
            name: 'ec_brands_order_index',
            fields: ['order']
        }
    ]
});
exports.default = Brand;
