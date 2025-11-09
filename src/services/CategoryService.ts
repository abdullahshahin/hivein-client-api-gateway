import { Category } from '../models';
import { CategoryAttributes, CategoryCreationAttributes } from '../models/Category';
import { CategoryResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';
import { sequelize } from '../config/database';

class CategoryService {
  /**
   * Get all categories with optional filtering
   */
  async getAllCategories(options?: QueryOptions): Promise<CategoryResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const categories = await Category.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: [
        'id', 'name', 'parent_id', 'description', 'status',
        'author_id', 'author_type', 'icon', 'order',
        'is_featured', 'is_default'
      ],
      order: [['order', 'ASC'], ['id', 'ASC']]
    });

    return categories.map(category => category.get({ plain: true }));
  }

  /**
   * Get category hierarchy
   */
  async getCategoryHierarchy(options?: QueryOptions): Promise<CategoryResponse[]> {
    const { filter = {} } = options || {};
    
    // Get root categories (parent_id = 0)
    const rootCategories = await Category.findAll({
      where: { 
        parent_id: 0,
        ...filter 
      },
      attributes: [
        'id', 'name', 'parent_id', 'description', 'status',
        'author_id', 'author_type', 'icon', 'order',
        'is_featured', 'is_default'
      ],
      order: [['order', 'ASC'], ['id', 'ASC']],
      include: [
        {
          model: Category,
          as: 'children',
          attributes: [
            'id', 'name', 'parent_id', 'description', 'status',
            'author_id', 'author_type', 'icon', 'order',
            'is_featured', 'is_default'
          ],
          required: false,
          order: [['order', 'ASC'], ['id', 'ASC']],
          include: [
            {
              model: Category,
              as: 'children',
              attributes: [
                'id', 'name', 'parent_id', 'description', 'status',
                'author_id', 'author_type', 'icon', 'order',
                'is_featured', 'is_default'
              ],
              required: false,
              order: [['order', 'ASC'], ['id', 'ASC']]
            }
          ]
        }
      ]
    });

    return rootCategories.map(category => category.get({ plain: true }));
  }

  /**
   * Get category by ID with children
   */
  async getCategoryById(id: number): Promise<CategoryResponse | null> {
    const category = await Category.findByPk(id, {
      attributes: [
        'id', 'name', 'parent_id', 'description', 'status',
        'author_id', 'author_type', 'icon', 'order',
        'is_featured', 'is_default'
      ],
      include: [
        {
          model: Category,
          as: 'children',
          attributes: [
            'id', 'name', 'parent_id', 'description', 'status',
            'author_id', 'author_type', 'icon', 'order',
            'is_featured', 'is_default'
          ],
          required: false,
          order: [['order', 'ASC'], ['id', 'ASC']],
          include: [
            {
              model: Category,
              as: 'children',
              attributes: [
                'id', 'name', 'parent_id', 'description', 'status',
                'author_id', 'author_type', 'icon', 'order',
                'is_featured', 'is_default'
              ],
              required: false,
              order: [['order', 'ASC'], ['id', 'ASC']]
            }
          ]
        }
      ],
      order: [
        [{ model: Category, as: 'children' }, 'order', 'ASC'],
        [{ model: Category, as: 'children' }, 'id', 'ASC'],
        [{ model: Category, as: 'children' }, { model: Category, as: 'children' }, 'order', 'ASC'],
        [{ model: Category, as: 'children' }, { model: Category, as: 'children' }, 'id', 'ASC']
      ]
    });

    if (!category) return null;
    
    return category.get({ plain: true });
  }

  /**
   * Create a new category
   */
  async createCategory(data: CategoryCreationAttributes): Promise<CategoryResponse> {
    const category = await Category.create(data);
    return category.get({ plain: true });
  }

  /**
   * Update an existing category
   */
  async updateCategory(id: number, data: Partial<CategoryAttributes>): Promise<CategoryResponse | null> {
    const category = await Category.findByPk(id);
    
    if (!category) return null;
    
    await category.update(data);
    return category.get({ plain: true });
  }

  /**
   * Delete a category and its children
   */
  async deleteCategory(id: number): Promise<boolean> {
    const t = await sequelize.transaction();
    
    try {
      const category = await Category.findByPk(id, { transaction: t });
      
      if (!category) {
        await t.rollback();
        return false;
      }
      
      // Get all children categories recursively
      const childrenIds = await this.getAllChildrenIds(id, t);
      
      // Delete all children
      if (childrenIds.length > 0) {
        await Category.destroy({
          where: { id: childrenIds },
          transaction: t
        });
      }
      
      // Delete the category itself
      await category.destroy({ transaction: t });
      
      await t.commit();
      return true;
    } catch (error) {
      await t.rollback();
      throw error;
    }
  }

  /**
   * Search categories by name
   */
  async searchCategories(query: string): Promise<CategoryResponse[]> {
    const categories = await Category.findAll({
      where: {
        name: { [Op.like]: `%${query}%` }
      },
      attributes: [
        'id', 'name', 'parent_id', 'description', 'status',
        'author_id', 'author_type', 'icon', 'order',
        'is_featured', 'is_default'
      ],
      order: [['order', 'ASC'], ['id', 'ASC']]
    });

    return categories.map(category => category.get({ plain: true }));
  }

  /**
   * Helper function to get all children IDs recursively
   */
  private async getAllChildrenIds(parentId: number, transaction?: any): Promise<number[]> {
    const children = await Category.findAll({
      where: { parent_id: parentId },
      attributes: ['id'],
      transaction
    });
    
    const childrenIds = children.map(child => child.id);
    
    // Recursively get all grandchildren
    for (const childId of childrenIds) {
      const grandchildrenIds = await this.getAllChildrenIds(childId, transaction);
      childrenIds.push(...grandchildrenIds);
    }
    
    return childrenIds;
  }
}

export default new CategoryService();