import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductAttribute attributes
export interface ProductAttributeAttributes {
  id: number;
  attribute_set_id: number;
  title: string;
  slug?: string | null;
  color?: string | null;
  image?: string | null;
  is_default: number;
  order: number;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for ProductAttribute creation attributes
export interface ProductAttributeCreationAttributes extends Optional<ProductAttributeAttributes, 'id'> {}

// ProductAttribute model
class ProductAttribute extends Model<ProductAttributeAttributes, ProductAttributeCreationAttributes> implements ProductAttributeAttributes {
  public id!: number;
  public attribute_set_id!: number;
  public title!: string;
  public slug?: string | null;
  public color?: string | null;
  public image?: string | null;
  public is_default!: number;
  public order!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations
  public static associate(models: any): void {
    // ProductAttribute belongs to ProductAttributeSet
    ProductAttribute.belongsTo(models.ProductAttributeSet, {
      foreignKey: 'attribute_set_id',
      as: 'attributeSet'
    });
  }
}

ProductAttribute.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    attribute_set_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING(120),
      allowNull: true,
    },
    color: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING(191),
      allowNull: true,
    },
    is_default: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    order: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'ProductAttribute',
    tableName: 'ec_product_attributes',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        name: 'attribute_set_status_index',
        fields: ['attribute_set_id']
      }
    ]
  }
);

export default ProductAttribute;