import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductCollectionProduct attributes
export interface ProductCollectionProductAttributes {
  product_collection_id: number;
  product_id: number;
}

// ProductCollectionProduct junction model
class ProductCollectionProduct extends Model<ProductCollectionProductAttributes> implements ProductCollectionProductAttributes {
  public product_collection_id!: number;
  public product_id!: number;

  // Define associations
  public static associate(models: any): void {
    // This is a junction table, associations are handled by the main models
  }
}

ProductCollectionProduct.init(
  {
    product_collection_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      primaryKey: true,
    },
    product_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      primaryKey: true,
    },
  },
  {
    sequelize,
    modelName: 'ProductCollectionProduct',
    tableName: 'ec_product_collection_products',
    timestamps: false,
    indexes: [
      {
        name: 'ec_product_collection_products_product_collection_id_index',
        fields: ['product_collection_id']
      },
      {
        name: 'ec_product_collection_products_product_id_index',
        fields: ['product_id']
      }
    ]
  }
);

export default ProductCollectionProduct;