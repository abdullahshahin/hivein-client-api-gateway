import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductCategoryProduct attributes
export interface ProductCategoryProductAttributes {
  category_id: number;
  product_id: number;
}

// ProductCategoryProduct junction model
class ProductCategoryProduct extends Model<ProductCategoryProductAttributes> implements ProductCategoryProductAttributes {
  public category_id!: number;
  public product_id!: number;

  // Define associations
  public static associate(models: any): void {
    // This is a junction table, associations are handled by the main models
  }
}

ProductCategoryProduct.init(
  {
    category_id: {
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
    modelName: 'ProductCategoryProduct',
    tableName: 'ec_product_category_product',
    timestamps: false,
    indexes: [
      {
        name: 'ec_product_category_product_category_id_index',
        fields: ['category_id']
      },
      {
        name: 'ec_product_category_product_product_id_index',
        fields: ['product_id']
      }
    ]
  }
);

export default ProductCategoryProduct;