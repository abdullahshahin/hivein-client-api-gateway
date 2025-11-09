import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductVariationItem attributes
export interface ProductVariationItemAttributes {
  id: number;
  attribute_id: number;
  variation_id: number;
}

// Interface for ProductVariationItem creation attributes
export interface ProductVariationItemCreationAttributes extends Optional<ProductVariationItemAttributes, 'id'> {}

// ProductVariationItem model
class ProductVariationItem extends Model<ProductVariationItemAttributes, ProductVariationItemCreationAttributes> implements ProductVariationItemAttributes {
  public id!: number;
  public attribute_id!: number;
  public variation_id!: number;

  // Define associations
  public static associate(models: any): void {
    // ProductVariationItem belongs to ProductAttribute
    ProductVariationItem.belongsTo(models.ProductAttribute, {
      foreignKey: 'attribute_id',
      as: 'attribute'
    });

    // ProductVariationItem belongs to ProductVariation
    ProductVariationItem.belongsTo(models.ProductVariation, {
      foreignKey: 'variation_id',
      as: 'variation'
    });
  }
}

ProductVariationItem.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    attribute_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
    },
    variation_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'ProductVariationItem',
    tableName: 'ec_product_variation_items',
    timestamps: false,
    indexes: [
      {
        name: 'attribute_variation_index',
        fields: ['attribute_id', 'variation_id']
      }
    ]
  }
);

export default ProductVariationItem;