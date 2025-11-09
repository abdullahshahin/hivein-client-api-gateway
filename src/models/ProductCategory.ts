import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for ProductCategory attributes
export interface ProductCategoryAttributes {
  id: number;
  name: string;
  parent_id: number;
  description?: string | null;
  status: string;
  order: number;
  image?: string | null;
  is_featured: number;
  icon?: string | null;
  icon_image?: string | null;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for ProductCategory creation attributes
export interface ProductCategoryCreationAttributes extends Optional<ProductCategoryAttributes, 'id'> {}

// ProductCategory model
class ProductCategory extends Model<ProductCategoryAttributes, ProductCategoryCreationAttributes> implements ProductCategoryAttributes {
  public id!: number;
  public name!: string;
  public parent_id!: number;
  public description?: string | null;
  public status!: string;
  public order!: number;
  public image?: string | null;
  public is_featured!: number;
  public icon?: string | null;
  public icon_image?: string | null;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Virtual property for hierarchy building (not stored in database)
  public children?: ProductCategory[];

  // Association methods for parent/child relationships
  public getParent!: () => Promise<ProductCategory | null>;
  public setParent!: (parent: ProductCategory | number) => Promise<void>;
  public getChildren!: () => Promise<ProductCategory[]>;
  public setChildren!: (children: ProductCategory[] | number[]) => Promise<void>;
  public addChild!: (child: ProductCategory | number) => Promise<void>;
  public removeChild!: (child: ProductCategory | number) => Promise<void>;

  // Association methods for products
  public getProducts!: () => Promise<any[]>;
  public setProducts!: (products: number[]) => Promise<void>;
  public addProduct!: (productId: number) => Promise<void>;
  public removeProduct!: (productId: number) => Promise<void>;

  // Define associations
  public static associate(models: any): void {
    // Self-referencing relationship for parent/child categories
    ProductCategory.belongsTo(ProductCategory, {
      foreignKey: 'parent_id',
      as: 'parent'
    });

    ProductCategory.hasMany(ProductCategory, {
      foreignKey: 'parent_id',
      as: 'children'
    });

    // ProductCategory belongs to many Products
    ProductCategory.belongsToMany(models.Product, {
      through: models.ProductCategoryProduct,
      foreignKey: 'category_id',
      otherKey: 'product_id',
      as: 'products'
    });
  }
}

ProductCategory.init(
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(191),
      allowNull: false,
    },
    parent_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    description: {
      type: DataTypes.TEXT('medium'),
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING(60),
      allowNull: false,
      defaultValue: 'published',
    },
    order: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    is_featured: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    icon: {
      type: DataTypes.STRING(191),
      allowNull: true,
    },
    icon_image: {
      type: DataTypes.STRING(191),
      allowNull: true,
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
    modelName: 'ProductCategory',
    tableName: 'ec_product_categories',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        name: 'ec_product_categories_parent_id_status_created_at_index',
        fields: ['parent_id', 'status', 'created_at']
      },
      {
        name: 'ec_product_categories_parent_id_status_index',
        fields: ['parent_id', 'status']
      }
    ]
  }
);

export default ProductCategory;