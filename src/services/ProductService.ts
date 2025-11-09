import { Product, ProductCategory, ProductCollection, ProductLabel, ProductTag, Brand } from '../models';
import { ProductAttributes, ProductCreationAttributes } from '../models/Product';
import { ProductResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class ProductService {
  /**
   * Get all products with optional filtering and relationships
   */
  async getAllProducts(options?: QueryOptions): Promise<ProductResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const products = await Product.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: [
        'id', 'name', 'description', 'status', 'images', 'sku', 'order',
        'quantity', 'is_featured', 'brand_id', 'price', 'sale_price',
        'stock_status', 'image', 'product_type', 'views'
      ],
      include: [
        {
          model: Brand,
          as: 'brand',
          attributes: ['id', 'name', 'logo']
        },
        {
          model: ProductCategory,
          as: 'categories',
          attributes: ['id', 'name', 'parent_id'],
          through: { attributes: [] }
        },
        {
          model: ProductCollection,
          as: 'collections',
          attributes: ['id', 'name', 'slug'],
          through: { attributes: [] }
        },
        {
          model: ProductLabel,
          as: 'labels',
          attributes: ['id', 'name', 'color', 'status'],
          through: { attributes: [] }
        },
        {
          model: ProductTag,
          as: 'tags',
          attributes: ['id', 'name', 'description', 'status'],
          through: { attributes: [] }
        },
        {
          model: ProductTag,
          as: 'tags',
          attributes: ['id', 'name', 'description', 'status'],
          through: { attributes: [] }
        }
      ],
      order: [['order', 'ASC'], ['id', 'DESC']]
    });

    return products.map(product => product.get({ plain: true }));
  }

  /**
   * Get product by ID with all relationships
   */
  async getProductById(id: number): Promise<ProductResponse | null> {
    const product = await Product.findByPk(id, {
      attributes: [
        'id', 'name', 'description', 'content', 'status', 'images', 'sku',
        'order', 'quantity', 'allow_checkout_when_out_of_stock',
        'with_storehouse_management', 'is_featured', 'brand_id', 'is_variation',
        'sale_type', 'price', 'sale_price', 'start_date', 'end_date',
        'length', 'wide', 'height', 'weight', 'tax_id', 'views',
        'stock_status', 'image', 'product_type', 'barcode', 'cost_per_item',
        'generate_license_code', 'store_id'
      ],
      include: [
        {
          model: Brand,
          as: 'brand',
          attributes: ['id', 'name', 'description', 'website', 'logo', 'status']
        },
        {
          model: ProductCategory,
          as: 'categories',
          attributes: ['id', 'name', 'parent_id', 'description', 'status', 'image'],
          through: { attributes: [] }
        },
        {
          model: ProductCollection,
          as: 'collections',
          attributes: ['id', 'name', 'slug', 'description', 'image', 'status'],
          through: { attributes: [] }
        },
        {
          model: ProductLabel,
          as: 'labels',
          attributes: ['id', 'name', 'color', 'status'],
          through: { attributes: [] }
        }
      ]
    });

    if (!product) return null;
    
    return product.get({ plain: true });
  }

  /**
   * Get product by SKU
   */
  async getProductBySku(sku: string): Promise<ProductResponse | null> {
    const product = await Product.findOne({
      where: { sku },
      attributes: [
        'id', 'name', 'description', 'status', 'images', 'sku', 'quantity',
        'is_featured', 'brand_id', 'price', 'sale_price', 'stock_status',
        'image', 'product_type'
      ],
      include: [
        {
          model: Brand,
          as: 'brand',
          attributes: ['id', 'name', 'logo']
        }
      ]
    });

    if (!product) return null;
    
    return product.get({ plain: true });
  }

  /**
   * Get products by category
   */
  async getProductsByCategory(categoryId: number, options?: QueryOptions): Promise<ProductResponse[]> {
    const { page = 1, limit = 10 } = options || {};
    
    const products = await Product.findAll({
      offset: (page - 1) * limit,
      limit,
      attributes: [
        'id', 'name', 'description', 'status', 'images', 'sku',
        'is_featured', 'brand_id', 'price', 'sale_price', 'stock_status',
        'image', 'product_type'
      ],
      include: [
        {
          model: ProductCategory,
          as: 'categories',
          where: { id: categoryId },
          attributes: ['id', 'name'],
          through: { attributes: [] }
        },
        {
          model: Brand,
          as: 'brand',
          attributes: ['id', 'name', 'logo']
        }
      ],
      order: [['order', 'ASC'], ['id', 'DESC']]
    });

    return products.map(product => product.get({ plain: true }));
  }

  /**
   * Get products by collection
   */
  async getProductsByCollection(collectionId: number, options?: QueryOptions): Promise<ProductResponse[]> {
    const { page = 1, limit = 10 } = options || {};
    
    const products = await Product.findAll({
      offset: (page - 1) * limit,
      limit,
      attributes: [
        'id', 'name', 'description', 'status', 'images', 'sku',
        'is_featured', 'brand_id', 'price', 'sale_price', 'stock_status',
        'image', 'product_type'
      ],
      include: [
        {
          model: ProductCollection,
          as: 'collections',
          where: { id: collectionId },
          attributes: ['id', 'name'],
          through: { attributes: [] }
        },
        {
          model: Brand,
          as: 'brand',
          attributes: ['id', 'name', 'logo']
        }
      ],
      order: [['order', 'ASC'], ['id', 'DESC']]
    });

    return products.map(product => product.get({ plain: true }));
  }

  /**
   * Get featured products
   */
  async getFeaturedProducts(options?: QueryOptions): Promise<ProductResponse[]> {
    const { page = 1, limit = 10 } = options || {};
    
    const products = await Product.findAll({
      where: { 
        is_featured: 1,
        status: 'published'
      },
      offset: (page - 1) * limit,
      limit,
      attributes: [
        'id', 'name', 'description', 'status', 'images', 'sku',
        'is_featured', 'brand_id', 'price', 'sale_price', 'stock_status',
        'image', 'product_type'
      ],
      include: [
        {
          model: Brand,
          as: 'brand',
          attributes: ['id', 'name', 'logo']
        }
      ],
      order: [['order', 'ASC'], ['id', 'DESC']]
    });

    return products.map(product => product.get({ plain: true }));
  }

  /**
   * Create a new product
   */
  async createProduct(data: ProductCreationAttributes): Promise<ProductResponse> {
    // Generate SKU if not provided
    if (!data.sku) {
      data.sku = `PRD-${Date.now()}`;
    }

    // Check if SKU already exists
    const existingProduct = await this.getProductBySku(data.sku);
    if (existingProduct) {
      // Append a counter to make it unique
      let counter = 1;
      let newSku = `${data.sku}-${counter}`;
      
      while (await this.getProductBySku(newSku)) {
        counter++;
        newSku = `${data.sku}-${counter}`;
      }
      
      data.sku = newSku;
    }
    
    const product = await Product.create(data);
    
    const result = product.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing product
   */
  async updateProduct(id: number, data: Partial<ProductAttributes>): Promise<ProductResponse | null> {
    const product = await Product.findByPk(id);
    
    if (!product) return null;
    
    // If SKU is being changed, check for uniqueness
    if (data.sku && data.sku !== product.sku) {
      const existingProduct = await this.getProductBySku(data.sku);
      if (existingProduct && existingProduct.id !== id) {
        // Append a counter to make it unique
        let counter = 1;
        let newSku = `${data.sku}-${counter}`;
        
        while (await this.getProductBySku(newSku)) {
          counter++;
          newSku = `${data.sku}-${counter}`;
        }
        
        data.sku = newSku;
      }
    }
    
    await product.update(data);
    
    const result = product.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete a product
   */
  async deleteProduct(id: number): Promise<boolean> {
    const product = await Product.findByPk(id);
    
    if (!product) return false;
    
    await product.destroy();
    
    return true;
  }

  /**
   * Search products by name, description, or SKU
   */
  async searchProducts(query: string, options?: QueryOptions): Promise<ProductResponse[]> {
    const { page = 1, limit = 10 } = options || {};
    
    const products = await Product.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { description: { [Op.like]: `%${query}%` } },
          { sku: { [Op.like]: `%${query}%` } }
        ]
      },
      offset: (page - 1) * limit,
      limit,
      attributes: [
        'id', 'name', 'description', 'status', 'images', 'sku',
        'is_featured', 'brand_id', 'price', 'sale_price', 'stock_status',
        'image', 'product_type'
      ],
      include: [
        {
          model: Brand,
          as: 'brand',
          attributes: ['id', 'name', 'logo']
        }
      ],
      order: [['order', 'ASC'], ['id', 'DESC']]
    });

    return products.map(product => product.get({ plain: true }));
  }

  /**
   * Update product categories
   */
  async updateProductCategories(productId: number, categoryIds: number[]): Promise<boolean> {
    const product = await Product.findByPk(productId);
    
    if (!product) return false;
    
    // Remove all existing category associations
    await product.setCategories([]);
    
    // Add new category associations
    if (categoryIds.length > 0) {
      await product.setCategories(categoryIds);
    }
    
    return true;
  }

  /**
   * Update product collections
   */
  async updateProductCollections(productId: number, collectionIds: number[]): Promise<boolean> {
    const product = await Product.findByPk(productId);
    
    if (!product) return false;
    
    // Remove all existing collection associations
    await product.setCollections([]);
    
    // Add new collection associations
    if (collectionIds.length > 0) {
      await product.setCollections(collectionIds);
    }
    
    return true;
  }

  /**
   * Update product stock
   */
  async updateProductStock(id: number, quantity: number, stockStatus?: string): Promise<ProductResponse | null> {
    const product = await Product.findByPk(id);
    
    if (!product) return null;
    
    const updateData: any = { quantity };
    
    if (stockStatus) {
      updateData.stock_status = stockStatus;
    } else {
      // Auto-determine stock status based on quantity
      updateData.stock_status = quantity > 0 ? 'in_stock' : 'out_of_stock';
    }
    
    await product.update(updateData);
    
    const result = product.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update product labels
   */
  async updateProductLabels(productId: number, labelIds: number[]): Promise<boolean> {
    const product = await Product.findByPk(productId);
    
    if (!product) return false;
    
    // Remove all existing label associations
    await product.setLabels([]);
    
    // Add new label associations
    if (labelIds.length > 0) {
      await product.setLabels(labelIds);
    }
    
    return true;
  }

  /**
   * Add label to product
   */
  async addLabelToProduct(productId: number, labelId: number): Promise<boolean> {
    const product = await Product.findByPk(productId);
    
    if (!product) return false;
    
    await product.addLabel(labelId);
    
    return true;
  }

  /**
   * Remove label from product
   */
  async removeLabelFromProduct(productId: number, labelId: number): Promise<boolean> {
    const product = await Product.findByPk(productId);
    
    if (!product) return false;
    
    await product.removeLabel(labelId);
    
    return true;
  }

  /**
   * Get products by label
   */
  async getProductsByLabel(labelId: number, options?: QueryOptions): Promise<ProductResponse[]> {
    const { page = 1, limit = 10 } = options || {};
    
    const products = await Product.findAll({
      offset: (page - 1) * limit,
      limit,
      attributes: [
        'id', 'name', 'description', 'status', 'images', 'sku',
        'is_featured', 'brand_id', 'price', 'sale_price', 'stock_status',
        'image', 'product_type'
      ],
      include: [
        {
          model: ProductLabel,
          as: 'labels',
          where: { id: labelId },
          attributes: ['id', 'name', 'color'],
          through: { attributes: [] }
        },
        {
          model: Brand,
          as: 'brand',
          attributes: ['id', 'name', 'logo']
        }
      ],
      order: [['order', 'ASC'], ['id', 'DESC']]
    });

    return products.map(product => product.get({ plain: true }));
  }

  /**
   * Update product tags
   */
  async updateProductTags(productId: number, tagIds: number[]): Promise<boolean> {
    const product = await Product.findByPk(productId);
    
    if (!product) return false;
    
    // Remove all existing tag associations
    await product.setTags([]);
    
    // Add new tag associations
    if (tagIds.length > 0) {
      await product.setTags(tagIds);
    }
    
    return true;
  }

  /**
   * Add tag to product
   */
  async addTagToProduct(productId: number, tagId: number): Promise<boolean> {
    const product = await Product.findByPk(productId);
    
    if (!product) return false;
    
    await product.addTag(tagId);
    
    return true;
  }

  /**
   * Remove tag from product
   */
  async removeTagFromProduct(productId: number, tagId: number): Promise<boolean> {
    const product = await Product.findByPk(productId);
    
    if (!product) return false;
    
    await product.removeTag(tagId);
    
    return true;
  }

  /**
   * Get products by tag
   */
  async getProductsByTag(tagId: number, options?: QueryOptions): Promise<ProductResponse[]> {
    const { page = 1, limit = 10 } = options || {};
    
    const products = await Product.findAll({
      offset: (page - 1) * limit,
      limit,
      attributes: [
        'id', 'name', 'description', 'status', 'images', 'sku',
        'is_featured', 'brand_id', 'price', 'sale_price', 'stock_status',
        'image', 'product_type'
      ],
      include: [
        {
          model: ProductTag,
          as: 'tags',
          where: { id: tagId },
          attributes: ['id', 'name', 'description'],
          through: { attributes: [] }
        },
        {
          model: Brand,
          as: 'brand',
          attributes: ['id', 'name', 'logo']
        }
      ],
      order: [['order', 'ASC'], ['id', 'DESC']]
    });

    return products.map(product => product.get({ plain: true }));
  }
}

export default new ProductService();