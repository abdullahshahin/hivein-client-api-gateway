import { FaqCategory, Faq } from '../models';
import { FaqCategoryAttributes, FaqCategoryCreationAttributes } from '../models/FaqCategory';
import { FaqCategoryResponse, QueryOptions } from '../types';

class FaqCategoryService {
  async getAllCategories(options?: QueryOptions): Promise<FaqCategoryResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const categories = await FaqCategory.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'name', 'order', 'status', 'description'],
      order: [['order', 'ASC']]
    });

    return categories.map(category => category.get({ plain: true }));
  }

  async getCategoryById(id: number): Promise<FaqCategoryResponse | null> {
    const category = await FaqCategory.findByPk(id, {
      attributes: ['id', 'name', 'order', 'status', 'description']
    });

    if (!category) return null;
    
    return category.get({ plain: true });
  }

  async getCategoryWithFaqs(id: number): Promise<FaqCategoryResponse | null> {
    const category = await FaqCategory.findByPk(id, {
      attributes: ['id', 'name', 'order', 'status', 'description'],
      include: [
        {
          model: Faq,
          as: 'faqs',
          attributes: ['id', 'question', 'answer', 'status'],
          where: { status: 'published' },
          required: false
        }
      ]
    });

    if (!category) return null;
    
    return category.get({ plain: true });
  }

  async createCategory(data: FaqCategoryCreationAttributes): Promise<FaqCategoryResponse> {
    const category = await FaqCategory.create(data);
    
    const result = category.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  async updateCategory(id: number, data: Partial<FaqCategoryAttributes>): Promise<FaqCategoryResponse | null> {
    const category = await FaqCategory.findByPk(id);
    
    if (!category) return null;
    
    await category.update(data);
    
    const result = category.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  async deleteCategory(id: number): Promise<boolean> {
    const category = await FaqCategory.findByPk(id);
    
    if (!category) return false;
    
    // Delete associated FAQs first
    await Faq.destroy({
      where: { category_id: id }
    });
    
    await category.destroy();
    
    return true;
  }
}

export default new FaqCategoryService();