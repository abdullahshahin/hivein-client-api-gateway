import { ProductCollection, Product } from '../models';
import { ProductCollectionAttributes, ProductCollectionCreationAttributes } from '../models/ProductCollection';
import { ProductCollectionResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';
import { slugify } from '../utils/helpers';

class ProductCollectionService {
  /**
   * Get all product collections with optional filtering
   */
  async getAllCollections(options?: QueryOptions): Promise<ProductCollectionResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const collections = await ProductCollection.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'name', 'slug', 'description', 'image', 'status', 'is_featured'],
      order: [['id', 'DESC']]
    });

    return collections.map(collection => collection.get({ plain: true }));
  }

  /**
   * Get collection by ID
   */
  async getCollectionById(id: number): Promise<ProductCollectionResponse | null> {
    const collection = await ProductCollection.findByPk(id, {
      attributes: ['id', 'name', 'slug', 'description', 'image', 'status', 'is_featured']
    });

    if (!collection) return null;
    
    return collection.get({ plain: true });
  }

  /**
   * Get collection by slug
   */
  async getCollectionBySlug(slug: string): Promise<ProductCollectionResponse | null> {
    const collection = await ProductCollection.findOne({
      where: { slug },
      attributes: ['id', 'name', 'slug', 'description', 'image', 'status', 'is_featured']
    });

    if (!collection) return null;
    
    return collection.get({ plain: true });
  }

  /**
   * Get collection with products
   */
  async getCollectionWithProducts(id: number, options?: QueryOptions): Promise<ProductCollectionResponse | null> {
    const { page = 1, limit = 10 } = options || {};
    
    const collection = await ProductCollection.findByPk(id, {
      attributes: ['id', 'name', 'slug', 'description', 'image', 'status', 'is_featured'],
      include: [
        {
          model: Product,
          as: 'products',
          attributes: ['id', 'name', 'description', 'status', 'sku', 'price', 'sale_price', 'image', 'is_featured'],
          through: { attributes: [] },
          limit
        }
      ]
    });

    if (!collection) return null;
    
    return collection.get({ plain: true });
  }

  /**
   * Create a new collection
   */
  async createCollection(data: ProductCollectionCreationAttributes): Promise<ProductCollectionResponse> {
    // Generate slug if not provided
    if (!data.slug && data.name) {
      data.slug = slugify(data.name);
    }

    // Check if slug already exists and make it unique if needed
    if (data.slug) {
      const slugExists = await this.getCollectionBySlug(data.slug);
      if (slugExists) {
        // Append a counter to make it unique
        let counter = 1;
        let newSlug = `${data.slug}-${counter}`;
        
        while (await this.getCollectionBySlug(newSlug)) {
          counter++;
          newSlug = `${data.slug}-${counter}`;
        }
        
        data.slug = newSlug;
      }
    }
    
    const collection = await ProductCollection.create(data);
    
    const result = collection.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing collection
   */
  async updateCollection(id: number, data: Partial<ProductCollectionAttributes>): Promise<ProductCollectionResponse | null> {
    const collection = await ProductCollection.findByPk(id);
    
    if (!collection) return null;
    
    // If slug is being changed, check for uniqueness
    if (data.slug && data.slug !== collection.slug) {
      const slugExists = await this.getCollectionBySlug(data.slug);
      if (slugExists && slugExists.id !== id) {
        // Append a counter to make it unique
        let counter = 1;
        let newSlug = `${data.slug}-${counter}`;
        
        while (await this.getCollectionBySlug(newSlug)) {
          counter++;
          newSlug = `${data.slug}-${counter}`;
        }
        
        data.slug = newSlug;
      }
    }
    
    await collection.update(data);
    
    const result = collection.get({ plain: true });
    
    // Remove timestamps from response
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete a collection
   */
  async deleteCollection(id: number): Promise<boolean> {
    const collection = await ProductCollection.findByPk(id);
    
    if (!collection) return false;
    
    await collection.destroy();
    
    return true;
  }

  /**
   * Search collections by name or description
   */
  async searchCollections(query: string): Promise<ProductCollectionResponse[]> {
    const collections = await ProductCollection.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { description: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: ['id', 'name', 'slug', 'description', 'image', 'status', 'is_featured'],
      order: [['id', 'DESC']]
    });

    return collections.map(collection => collection.get({ plain: true }));
  }

  /**
   * Get featured collections
   */
  async getFeaturedCollections(): Promise<ProductCollectionResponse[]> {
    const collections = await ProductCollection.findAll({
      where: { 
        is_featured: 1,
        status: 'published'
      },
      attributes: ['id', 'name', 'slug', 'description', 'image', 'status', 'is_featured'],
      order: [['id', 'DESC']]
    });

    return collections.map(collection => collection.get({ plain: true }));
  }

  /**
   * Add product to collection
   */
  async addProductToCollection(collectionId: number, productId: number): Promise<boolean> {
    const collection = await ProductCollection.findByPk(collectionId);
    
    if (!collection) return false;
    
    await collection.addProduct(productId);
    
    return true;
  }

  /**
   * Remove product from collection
   */
  async removeProductFromCollection(collectionId: number, productId: number): Promise<boolean> {
    const collection = await ProductCollection.findByPk(collectionId);
    
    if (!collection) return false;
    
    await collection.removeProduct(productId);
    
    return true;
  }

  /**
   * Update collection products
   */
  async updateCollectionProducts(collectionId: number, productIds: number[]): Promise<boolean> {
    const collection = await ProductCollection.findByPk(collectionId);
    
    if (!collection) return false;
    
    // Remove all existing product associations
    await collection.setProducts([]);
    
    // Add new product associations
    if (productIds.length > 0) {
      await collection.setProducts(productIds);
    }
    
    return true;
  }
}

export default new ProductCollectionService();