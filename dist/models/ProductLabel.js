"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// ProductLabel model
class ProductLabel extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // ProductLabel belongs to many Products
        ProductLabel.belongsToMany(models.Product, {
            through: models.ProductLabelProduct,
            foreignKey: 'product_label_id',
            otherKey: 'product_id',
            as: 'products'
        });
    }
}
ProductLabel.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: false,
    },
    color: {
        type: sequelize_1.DataTypes.STRING(120),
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
    modelName: 'ProductLabel',
    tableName: 'ec_product_labels',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});
exports.default = ProductLabel;
