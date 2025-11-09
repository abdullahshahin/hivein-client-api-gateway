"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// Product model
class Product extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // Product belongs to Brand
        Product.belongsTo(models.Brand, {
            foreignKey: 'brand_id',
            as: 'brand'
        });
        // Product belongs to many Categories
        Product.belongsToMany(models.ProductCategory, {
            through: models.ProductCategoryProduct,
            foreignKey: 'product_id',
            otherKey: 'category_id',
            as: 'categories'
        });
        // Product belongs to many Collections
        Product.belongsToMany(models.ProductCollection, {
            through: models.ProductCollectionProduct,
            foreignKey: 'product_id',
            otherKey: 'product_collection_id',
            as: 'collections'
        });
        // Product belongs to many Labels
        Product.belongsToMany(models.ProductLabel, {
            through: models.ProductLabelProduct,
            foreignKey: 'product_id',
            otherKey: 'product_label_id',
            as: 'labels'
        });
        // Product belongs to many Tags
        Product.belongsToMany(models.ProductTag, {
            through: models.ProductTagProduct,
            foreignKey: 'product_id',
            otherKey: 'tag_id',
            as: 'tags'
        });
        // Product has many cross-sale relations (from)
        Product.hasMany(models.ProductCrossSaleRelation, {
            foreignKey: 'from_product_id',
            as: 'crossSaleRelations'
        });
        // Product has many cross-sale relations (to)
        Product.hasMany(models.ProductCrossSaleRelation, {
            foreignKey: 'to_product_id',
            as: 'crossSaleRelationsTo'
        });
        // Product has many variations (as configurable product)
        Product.hasMany(models.ProductVariation, {
            foreignKey: 'configurable_product_id',
            as: 'variations'
        });
        // Product has many variations (as variant product)
        Product.hasMany(models.ProductVariation, {
            foreignKey: 'product_id',
            as: 'variationsAsVariant'
        });
        // Product has many options
        Product.hasMany(models.ProductOption, {
            foreignKey: 'product_id',
            as: 'options'
        });
    }
}
Product.init({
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
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
    content: {
        type: sequelize_1.DataTypes.TEXT('long'),
        allowNull: true,
    },
    status: {
        type: sequelize_1.DataTypes.STRING(60),
        allowNull: false,
        defaultValue: 'published',
    },
    images: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
    sku: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: true,
    },
    order: {
        type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    quantity: {
        type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
        allowNull: true,
    },
    allow_checkout_when_out_of_stock: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    with_storehouse_management: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    is_featured: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    brand_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: true,
    },
    is_variation: {
        type: sequelize_1.DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0,
    },
    sale_type: {
        type: sequelize_1.DataTypes.TINYINT,
        allowNull: false,
        defaultValue: 0,
    },
    price: {
        type: sequelize_1.DataTypes.DOUBLE.UNSIGNED,
        allowNull: true,
    },
    sale_price: {
        type: sequelize_1.DataTypes.DOUBLE.UNSIGNED,
        allowNull: true,
    },
    start_date: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    end_date: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    length: {
        type: sequelize_1.DataTypes.DOUBLE(8, 2),
        allowNull: true,
    },
    wide: {
        type: sequelize_1.DataTypes.DOUBLE(8, 2),
        allowNull: true,
    },
    height: {
        type: sequelize_1.DataTypes.DOUBLE(8, 2),
        allowNull: true,
    },
    weight: {
        type: sequelize_1.DataTypes.DOUBLE(8, 2),
        allowNull: true,
    },
    tax_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: true,
    },
    views: {
        type: sequelize_1.DataTypes.BIGINT,
        allowNull: false,
        defaultValue: 0,
    },
    stock_status: {
        type: sequelize_1.DataTypes.STRING(191),
        allowNull: true,
        defaultValue: 'in_stock',
    },
    created_by_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    created_by_type: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: false,
        defaultValue: 'Botble\\ACL\\Models\\User',
    },
    image: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    product_type: {
        type: sequelize_1.DataTypes.STRING(60),
        allowNull: true,
        defaultValue: 'physical',
    },
    barcode: {
        type: sequelize_1.DataTypes.STRING(50),
        allowNull: true,
    },
    cost_per_item: {
        type: sequelize_1.DataTypes.DOUBLE,
        allowNull: true,
    },
    generate_license_code: {
        type: sequelize_1.DataTypes.TINYINT(),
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
    modelName: 'Product',
    tableName: 'ec_products',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            name: 'ec_products_brand_id_status_is_variation_created_at_index',
            fields: ['brand_id', 'status', 'is_variation', 'created_at']
        },
        {
            name: 'sale_type_index',
            fields: ['sale_type']
        },
        {
            name: 'start_date_index',
            fields: ['start_date']
        },
        {
            name: 'end_date_index',
            fields: ['end_date']
        },
        {
            name: 'sale_price_index',
            fields: ['sale_price']
        },
        {
            name: 'is_variation_index',
            fields: ['is_variation']
        },
        {
            name: 'ec_products_sku_index',
            fields: ['sku']
        }
    ]
});
exports.default = Product;
