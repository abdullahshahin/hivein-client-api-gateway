import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductTagProduct attributes
export interface ProductTagProductAttributes {
  product_id: number;
  tag_id: number;
}

// ProductTagProduct junction model
class ProductTagProduct extends Model<ProductTagProductAttributes> implements ProductTagProductAttributes {
  public product_id!: number;
  public tag_id!: number;

  // Define associations
  public static associate(models: any): void {
    // This is a junction table, associations are handled by the main models
  }
}

ProductTagProduct.init(
  {
    product_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      primaryKey: true,
    },
    tag_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      primaryKey: true,
    },
  },
  {
    sequelize,
    modelName: 'ProductTagProduct',
    tableName: 'ec_product_tag_product',
    timestamps: false,
    indexes: [
      {
        name: 'ec_product_tag_product_product_id_index',
        fields: ['product_id']
      },
      {
        name: 'ec_product_tag_product_tag_id_index',
        fields: ['tag_id']
      }
    ]
  }
);

export default ProductTagProduct;