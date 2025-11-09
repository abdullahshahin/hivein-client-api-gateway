import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Product attributes
export interface ProductAttributes {
  id: number;
  name: string;
  description?: string | null;
  content?: string | null;
  status: string;
  images?: string | null;
  sku?: string | null;
  order: number;
  quantity?: number | null;
  allow_checkout_when_out_of_stock: number;
  with_storehouse_management: number;
  is_featured: number;
  brand_id?: number | null;
  is_variation: number;
  sale_type: number;
  price?: number | null;
  sale_price?: number | null;
  start_date?: Date | null;
  end_date?: Date | null;
  length?: number | null;
  wide?: number | null;
  height?: number | null;
  weight?: number | null;
  tax_id?: number | null;
  views: number;
  stock_status?: string | null;
  created_by_id: number;
  created_by_type: string;
  image?: string | null;
  product_type?: string | null;
  barcode?: string | null;
  cost_per_item?: number | null;
  generate_license_code: number;
  created_at?: Date;
  updated_at?: Date;
}

// Interface for Product creation attributes
export interface ProductCreationAttributes extends Optional<ProductAttributes, 'id'> {}

// Product model
class Product extends Model<ProductAttributes, ProductCreationAttributes> implements ProductAttributes {
  public id!: number;
  public name!: string;
  public description?: string | null;
  public content?: string | null;
  public status!: string;
  public images?: string | null;
  public sku?: string | null;
  public order!: number;
  public quantity?: number | null;
  public allow_checkout_when_out_of_stock!: number;
  public with_storehouse_management!: number;
  public is_featured!: number;
  public brand_id?: number | null;
  public is_variation!: number;
  public sale_type!: number;
  public price?: number | null;
  public sale_price?: number | null;
  public start_date?: Date | null;
  public end_date?: Date | null;
  public length?: number | null;
  public wide?: number | null;
  public height?: number | null;
  public weight?: number | null;
  public tax_id?: number | null;
  public views!: number;
  public stock_status?: string | null;
  public created_by_id!: number;
  public created_by_type!: string;
  public image?: string | null;
  public product_type?: string | null;
  public barcode?: string | null;
  public cost_per_item?: number | null;
  public generate_license_code!: number;
  public readonly created_at!: Date;
  public readonly updated_at!: Date;

  // Association methods for categories
  public setCategories!: (categories: number[]) => Promise<void>;
  public getCategories!: () => Promise<any[]>;
  public addCategory!: (categoryId: number) => Promise<void>;
  public removeCategory!: (categoryId: number) => Promise<void>;

  // Association methods for collections
  public setCollections!: (collections: number[]) => Promise<void>;
  public getCollections!: () => Promise<any[]>;
  public addCollection!: (collectionId: number) => Promise<void>;
  public removeCollection!: (collectionId: number) => Promise<void>;

  // Associatetion methods for Label
  public setLabels!: (labels: number[]) => Promise<void>;
  public getLabels!: () => Promise<any[]>;
  public addLabel!: (labelId: number) => Promise<void>;
  public removeLabel!: (labelId: number) => Promise<void>;

    // Associatetion methods for Tags
    public setTags!: (tags: number[]) => Promise<void>;
    public getTags!: () => Promise<any[]>;
    public addTag!: (tagId: number) => Promise<void>;
    public removeTag!: (tagId: number) => Promise<void>;

  // Define associations
  public static associate(models: any): void {
    // Product belongs to Brand
    Product.belongsTo(models.Brand, {
      foreignKey: 'brand_id',
      as: 'brand'
    });

    // Product belongs to many Categories
    Product.belongsToMany(models.ProductCategory, {
      through: models.ProductCategoryProduct,
      foreignKey: 'product_id',
      otherKey: 'category_id',
      as: 'categories'
    });

    // Product belongs to many Collections
    Product.belongsToMany(models.ProductCollection, {
      through: models.ProductCollectionProduct,
      foreignKey: 'product_id',
      otherKey: 'product_collection_id',
      as: 'collections'
    });

    // Product belongs to many Labels
    Product.belongsToMany(models.ProductLabel, {
      through: models.ProductLabelProduct,
      foreignKey: 'product_id',
      otherKey: 'product_label_id',
      as: 'labels'
    });

    // Product belongs to many Tags
    Product.belongsToMany(models.ProductTag, {
      through: models.ProductTagProduct,
      foreignKey: 'product_id',
      otherKey: 'tag_id',
      as: 'tags'
    });

    // Product has many cross-sale relations (from)
    Product.hasMany(models.ProductCrossSaleRelation, {
      foreignKey: 'from_product_id',
      as: 'crossSaleRelations'
    });

    // Product has many cross-sale relations (to)
    Product.hasMany(models.ProductCrossSaleRelation, {
      foreignKey: 'to_product_id',
      as: 'crossSaleRelationsTo'
    });

    // Product has many variations (as configurable product)
    Product.hasMany(models.ProductVariation, {
      foreignKey: 'configurable_product_id',
      as: 'variations'
    });

    // Product has many variations (as variant product)
    Product.hasMany(models.ProductVariation, {
      foreignKey: 'product_id',
      as: 'variationsAsVariant'
    });

    // Product has many options
    Product.hasMany(models.ProductOption, {
      foreignKey: 'product_id',
      as: 'options'
    });
  }
}

Product.init(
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
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    content: {
      type: DataTypes.TEXT('long'),
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING(60),
      allowNull: false,
      defaultValue: 'published',
    },
    images: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    sku: {
      type: DataTypes.STRING(191),
      allowNull: true,
    },
    order: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    quantity: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
    },
    allow_checkout_when_out_of_stock: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    with_storehouse_management: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    is_featured: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    brand_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: true,
    },
    is_variation: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
    },
    sale_type: {
      type: DataTypes.TINYINT,
      allowNull: false,
      defaultValue: 0,
    },
    price: {
      type: DataTypes.DOUBLE.UNSIGNED,
      allowNull: true,
    },
    sale_price: {
      type: DataTypes.DOUBLE.UNSIGNED,
      allowNull: true,
    },
    start_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    end_date: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    length: {
      type: DataTypes.DOUBLE(8, 2),
      allowNull: true,
    },
    wide: {
      type: DataTypes.DOUBLE(8, 2),
      allowNull: true,
    },
    height: {
      type: DataTypes.DOUBLE(8, 2),
      allowNull: true,
    },
    weight: {
      type: DataTypes.DOUBLE(8, 2),
      allowNull: true,
    },
    tax_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: true,
    },
    views: {
      type: DataTypes.BIGINT,
      allowNull: false,
      defaultValue: 0,
    },
    stock_status: {
      type: DataTypes.STRING(191),
      allowNull: true,
      defaultValue: 'in_stock',
    },
    created_by_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    created_by_type: {
      type: DataTypes.STRING(255),
      allowNull: false,
      defaultValue: 'Botble\\ACL\\Models\\User',
    },
    image: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    product_type: {
      type: DataTypes.STRING(60),
      allowNull: true,
      defaultValue: 'physical',
    },
    barcode: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    cost_per_item: {
      type: DataTypes.DOUBLE,
      allowNull: true,
    },
    generate_license_code: {
      type: DataTypes.TINYINT(),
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
    modelName: 'Product',
    tableName: 'ec_products',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
      {
        name: 'ec_products_brand_id_status_is_variation_created_at_index',
        fields: ['brand_id', 'status', 'is_variation', 'created_at']
      },
      {
        name: 'sale_type_index',
        fields: ['sale_type']
      },
      {
        name: 'start_date_index',
        fields: ['start_date']
      },
      {
        name: 'end_date_index',
        fields: ['end_date']
      },
      {
        name: 'sale_price_index',
        fields: ['sale_price']
      },
      {
        name: 'is_variation_index',
        fields: ['is_variation']
      },
      {
        name: 'ec_products_sku_index',
        fields: ['sku']
      }
    ]
  }
);

export default Product;