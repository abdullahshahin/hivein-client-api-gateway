import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductCrossSaleRelation attributes
export interface ProductCrossSaleRelationAttributes {
  from_product_id: number;
  to_product_id: number;
  is_variant: number;
  price?: number | null;
  price_type: string;
  apply_to_all_variations: number;
}

// ProductCrossSaleRelation model
class ProductCrossSaleRelation extends Model<ProductCrossSaleRelationAttributes> implements ProductCrossSaleRelationAttributes {
  public from_product_id!: number;
  public to_product_id!: number;
  public is_variant!: number;
  public price?: number | null;
  public price_type!: string;
  public apply_to_all_variations!: number;

  // Define associations
  public static associate(models: any): void {
    // ProductCrossSaleRelation belongs to Product (from)
    ProductCrossSaleRelation.belongsTo(models.Product, {
      foreignKey: 'from_product_id',
      as: 'fromProduct'
    });

    // ProductCrossSaleRelation belongs to Product (to)
    ProductCrossSaleRelation.belongsTo(models.Product, {
      foreignKey: 'to_product_id',
      as: 'toProduct'
    });
  }
}

ProductCrossSaleRelation.init(
  {
    from_product_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      primaryKey: true,
    },
    to_product_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      primaryKey: true,
    },
    is_variant: {
      type: DataTypes.TINYINT(),
      allowNull: false,
      defaultValue: 0,
    },
    price: {
      type: DataTypes.DECIMAL(15, 2),
      allowNull: true,
      defaultValue: 0.00,
    },
    price_type: {
      type: DataTypes.STRING(191),
      allowNull: false,
      defaultValue: 'fixed',
    },
    apply_to_all_variations: {
      type: DataTypes.TINYINT(),
      allowNull: false,
      defaultValue: 1,
    },
  },
  {
    sequelize,
    modelName: 'ProductCrossSaleRelation',
    tableName: 'ec_product_cross_sale_relations',
    timestamps: false,
    indexes: [
      {
        name: 'ec_product_cross_sale_relations_from_product_id_index',
        fields: ['from_product_id']
      },
      {
        name: 'ec_product_cross_sale_relations_to_product_id_index',
        fields: ['to_product_id']
      }
    ]
  }
);

export default ProductCrossSaleRelation;