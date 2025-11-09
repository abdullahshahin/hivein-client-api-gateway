import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductVariation attributes
export interface ProductVariationAttributes {
  id: number;
  product_id?: number | null;
  configurable_product_id: number;
  is_default: number;
}

// Interface for ProductVariation creation attributes
export interface ProductVariationCreationAttributes extends Optional<ProductVariationAttributes, 'id'> {}

// ProductVariation model
class ProductVariation extends Model<ProductVariationAttributes, ProductVariationCreationAttributes> implements ProductVariationAttributes {
  public id!: number;
  public product_id?: number | null;
  public configurable_product_id!: number;
  public is_default!: number;

  // Define associations
  public static associate(models: any): void {
    // ProductVariation belongs to Product (variant product)
    ProductVariation.belongsTo(models.Product, {
      foreignKey: 'product_id',
      as: 'product'
    });

    // ProductVariation belongs to Product (configurable product)
    ProductVariation.belongsTo(models.Product, {
      foreignKey: 'configurable_product_id',
      as: 'configurableProduct'
    });

    // ProductVariation has many ProductVariationItems
    ProductVariation.hasMany(models.ProductVariationItem, {
      foreignKey: 'variation_id',
      as: 'variationItems'
    });
  }
}

ProductVariation.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    product_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: true,
    },
    configurable_product_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
    },
    is_default: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    modelName: 'ProductVariation',
    tableName: 'ec_product_variations',
    timestamps: false,
    indexes: [
      {
        name: 'ec_product_variations_product_id_configurable_product_id_unique',
        fields: ['product_id', 'configurable_product_id'],
        unique: true
      },
      {
        name: 'configurable_product_index',
        fields: ['product_id', 'configurable_product_id']
      }
    ]
  }
);

export default ProductVariation;