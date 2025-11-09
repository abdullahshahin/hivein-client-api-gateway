import { ProductCategory, Product } from '../models';
import { ProductCategoryAttributes, ProductCategoryCreationAttributes } from '../models/ProductCategory';
import { ProductCategoryResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class ProductCategoryService {
  /**
   * Get all product categories with optional filtering
   */
  async getAllCategories(options?: QueryOptions): Promise<ProductCategoryResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const categories = await ProductCategory.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
      order: [['order', 'ASC'], ['id', 'ASC']]
    });

    return categories.map(category => category.get({ plain: true }));
  }

  /**
   * Get category hierarchy (tree structure)
   */
  async getCategoryHierarchy(): Promise<ProductCategoryResponse[]> {
    const categories = await ProductCategory.findAll({
      attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
      order: [['order', 'ASC'], ['id', 'ASC']]
    });

    // Build hierarchy
    const categoryMap = new Map<number, ProductCategoryResponse>();
    const rootCategories: ProductCategoryResponse[] = [];

    // First pass: create map of all categories with children array
    categories.forEach(category => {
      const categoryData = category.get({ plain: true }) as ProductCategoryResponse;
      categoryData.children = [];
      categoryMap.set(categoryData.id, categoryData);
    });

    // Second pass: build hierarchy
    categories.forEach(category => {
      const categoryData = categoryMap.get(category.id);
      if (categoryData) {
        if (category.parent_id === 0) {
          rootCategories.push(categoryData);
        } else {
          const parent = categoryMap.get(category.parent_id);
          if (parent && parent.children) {
            parent.children.push(categoryData);
          }
        }
      }
    });

    return rootCategories;
  }

  /**
   * Get category by ID with children
   */
  async getCategoryById(id: number): Promise<ProductCategoryResponse | null> {
    const category = await ProductCategory.findByPk(id, {
      attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
      include: [
        {
          model: ProductCategory,
          as: 'children',
          attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured']
        }
      ]
    });

    if (!category) return null;
    
    return category.get({ plain: true }) as ProductCategoryResponse;
  }

  /**
   * Get category with products
   */
  async getCategoryWithProducts(id: number, options?: QueryOptions): Promise<ProductCategoryResponse | null> {
    const { page = 1, limit = 10 } = options || {};
    
    const category = await ProductCategory.findByPk(id, {
      attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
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

    if (!category) return null;
    
    return category.get({ plain: true }) as ProductCategoryResponse;
  }

  /**
   * Create a new category
   */
  async createCategory(data: ProductCategoryCreationAttributes): Promise<ProductCategoryResponse> {
    const category = await ProductCategory.create(data);
    
    const result = category.get({ plain: true }) as ProductCategoryResponse;
    
    // Remove timestamps from response
    delete (result as any).created_at;
    delete (result as any).updated_at;
    
    return result;
  }

  /**
   * Update an existing category
   */
  async updateCategory(id: number, data: Partial<ProductCategoryAttributes>): Promise<ProductCategoryResponse | null> {
    const category = await ProductCategory.findByPk(id);
    
    if (!category) return null;
    
    await category.update(data);
    
    const result = category.get({ plain: true }) as ProductCategoryResponse;
    
    // Remove timestamps from response
    delete (result as any).created_at;
    delete (result as any).updated_at;
    
    return result;
  }

  /**
   * Delete a category and its children
   */
  async deleteCategory(id: number): Promise<boolean> {
    const category = await ProductCategory.findByPk(id);
    
    if (!category) return false;
    
    // First, delete all child categories recursively
    await this.deleteChildCategories(id);
    
    // Then delete the category itself
    await category.destroy();
    
    return true;
  }

  /**
   * Delete child categories recursively
   */
  private async deleteChildCategories(parentId: number): Promise<void> {
    const childCategories = await ProductCategory.findAll({
      where: { parent_id: parentId },
      attributes: ['id']
    });

    for (const child of childCategories) {
      await this.deleteChildCategories(child.id);
      await child.destroy();
    }
  }

  /**
   * Search categories by name
   */
  async searchCategories(query: string): Promise<ProductCategoryResponse[]> {
    const categories = await ProductCategory.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { description: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured'],
      order: [['order', 'ASC'], ['id', 'ASC']]
    });

    return categories.map(category => category.get({ plain: true }));
  }

  /**
   * Get featured categories
   */
  async getFeaturedCategories(): Promise<ProductCategoryResponse[]> {
    const categories = await ProductCategory.findAll({
      where: { 
        is_featured: 1,
        status: 'published'
      },
      attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
      order: [['order', 'ASC'], ['id', 'ASC']]
    });

    return categories.map(category => category.get({ plain: true }));
  }

  /**
   * Update category positions
   */
  async updateCategoryPositions(positions: Array<{ id: number; order: number }>): Promise<boolean> {
    try {
      for (const position of positions) {
        await ProductCategory.update(
          { order: position.order },
          { where: { id: position.id } }
        );
      }
      return true;
    } catch (error) {
      return false;
    }
  }

  /**
   * Get root categories (parent_id = 0)
   */
  async getRootCategories(): Promise<ProductCategoryResponse[]> {
    const categories = await ProductCategory.findAll({
      where: { parent_id: 0 },
      attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
      order: [['order', 'ASC'], ['id', 'ASC']]
    });

    return categories.map(category => category.get({ plain: true }));
  }

  /**
   * Get children of a specific category
   */
  async getCategoryChildren(parentId: number): Promise<ProductCategoryResponse[]> {
    const categories = await ProductCategory.findAll({
      where: { parent_id: parentId },
      attributes: ['id', 'name', 'parent_id', 'description', 'status', 'order', 'image', 'is_featured', 'icon', 'icon_image'],
      order: [['order', 'ASC'], ['id', 'ASC']]
    });

    return categories.map(category => category.get({ plain: true }));
  }
}

export default new ProductCategoryService();