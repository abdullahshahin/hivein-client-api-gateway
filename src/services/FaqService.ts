import { Faq, FaqCategory } from '../models';
import { FaqAttributes, FaqCreationAttributes } from '../models/Faq';
import { FaqResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class FaqService {
  async getAllFaqs(options?: QueryOptions): Promise<FaqResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const faqs = await Faq.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'question', 'answer', 'category_id', 'status'],
      include: [
        {
          model: FaqCategory,
          as: 'category',
          attributes: ['id', 'name'],
          required: false
        }
      ],
      order: [['id', 'DESC']]
    });

    return faqs.map(faq => faq.get({ plain: true }));
  }

  async getFaqById(id: number): Promise<FaqResponse | null> {
    const faq = await Faq.findByPk(id, {
      attributes: ['id', 'question', 'answer', 'category_id', 'status'],
      include: [
        {
          model: FaqCategory,
          as: 'category',
          attributes: ['id', 'name'],
          required: false
        }
      ]
    });

    if (!faq) return null;
    
    return faq.get({ plain: true });
  }

  async getFaqsByCategory(categoryId: number): Promise<FaqResponse[]> {
    const faqs = await Faq.findAll({
      where: { 
        category_id: categoryId,
        status: 'published'
      },
      attributes: ['id', 'question', 'answer', 'category_id', 'status'],
      order: [['id', 'ASC']]
    });

    return faqs.map(faq => faq.get({ plain: true }));
  }

  async createFaq(data: FaqCreationAttributes): Promise<FaqResponse> {
    const faq = await Faq.create(data);
    
    const result = faq.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  async updateFaq(id: number, data: Partial<FaqAttributes>): Promise<FaqResponse | null> {
    const faq = await Faq.findByPk(id);
    
    if (!faq) return null;
    
    await faq.update(data);
    
    const result = faq.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  async deleteFaq(id: number): Promise<boolean> {
    const faq = await Faq.findByPk(id);
    
    if (!faq) return false;
    
    await faq.destroy();
    
    return true;
  }

  async searchFaqs(query: string): Promise<FaqResponse[]> {
    const faqs = await Faq.findAll({
      where: {
        [Op.or]: [
          { question: { [Op.like]: `%${query}%` } },
          { answer: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: ['id', 'question', 'answer', 'category_id', 'status'],
      include: [
        {
          model: FaqCategory,
          as: 'category',
          attributes: ['id', 'name'],
          required: false
        }
      ]
    });

    return faqs.map(faq => faq.get({ plain: true }));
  }
}

export default new FaqService();