import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductAttributeSet attributes
export interface ProductAttributeSetAttributes {
  id: number;
  title: string;
  slug?: string | null;
  display_layout: string;
  is_searchable: number;
  is_comparable: number;
  is_use_in_product_listing: number;
  status: string;
  order: number;
  use_image_from_product_variation: number;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for ProductAttributeSet creation attributes
export interface ProductAttributeSetCreationAttributes extends Optional<ProductAttributeSetAttributes, 'id'> {}

// ProductAttributeSet model
class ProductAttributeSet extends Model<ProductAttributeSetAttributes, ProductAttributeSetCreationAttributes> implements ProductAttributeSetAttributes {
  public id!: number;
  public title!: string;
  public slug?: string | null;
  public display_layout!: string;
  public is_searchable!: number;
  public is_comparable!: number;
  public is_use_in_product_listing!: number;
  public status!: string;
  public order!: number;
  public use_image_from_product_variation!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Define associations
  public static associate(models: any): void {
    // ProductAttributeSet has many ProductAttributes
    ProductAttributeSet.hasMany(models.ProductAttribute, {
      foreignKey: 'attribute_set_id',
      as: 'attributes'
    });
  }
}

ProductAttributeSet.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    title: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING(120),
      allowNull: true,
    },
    display_layout: {
      type: DataTypes.STRING(191),
      allowNull: false,
      defaultValue: 'swatch_dropdown',
    },
    is_searchable: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 1,
    },
    is_comparable: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 1,
    },
    is_use_in_product_listing: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    status: {
      type: DataTypes.STRING(60),
      allowNull: false,
      defaultValue: 'published',
    },
    order: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    use_image_from_product_variation: {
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
    modelName: 'ProductAttributeSet',
    tableName: 'ec_product_attribute_sets',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

export default ProductAttributeSet;