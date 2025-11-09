import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductLabelProduct attributes
export interface ProductLabelProductAttributes {
  product_label_id: number;
  product_id: number;
}

// ProductLabelProduct junction model
class ProductLabelProduct extends Model<ProductLabelProductAttributes> implements ProductLabelProductAttributes {
  public product_label_id!: number;
  public product_id!: number;

  // Define associations
  public static associate(models: any): void {
    // This is a junction table, associations are handled by the main models
  }
}

ProductLabelProduct.init(
  {
    product_label_id: {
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
    modelName: 'ProductLabelProduct',
    tableName: 'ec_product_label_products',
    timestamps: false,
    indexes: [
      {
        name: 'ec_product_label_products_product_label_id_index',
        fields: ['product_label_id']
      },
      {
        name: 'ec_product_label_products_product_id_index',
        fields: ['product_id']
      }
    ]
  }
);

export default ProductLabelProduct;