import { Testimonial } from '../models';
import { TestimonialAttributes, TestimonialCreationAttributes } from '../models/Testimonial';
import { TestimonialResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class TestimonialService {
  /**
   * Get all testimonials with optional filtering
   */
  async getAllTestimonials(options?: QueryOptions): Promise<TestimonialResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const testimonials = await Testimonial.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'name', 'content', 'image', 'company', 'status'],
      order: [['created_at', 'DESC']]
    });

    return testimonials.map(testimonial => testimonial.get({ plain: true }));
  }

  /**
   * Get testimonial by ID
   */
  async getTestimonialById(id: number): Promise<TestimonialResponse | null> {
    const testimonial = await Testimonial.findByPk(id, {
      attributes: ['id', 'name', 'content', 'image', 'company', 'status']
    });

    if (!testimonial) return null;
    
    return testimonial.get({ plain: true });
  }

  /**
   * Create a new testimonial
   */
  async createTestimonial(data: TestimonialCreationAttributes): Promise<TestimonialResponse> {
    const testimonial = await Testimonial.create(data);
    
    const result = testimonial.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing testimonial
   */
  async updateTestimonial(id: number, data: Partial<TestimonialAttributes>): Promise<TestimonialResponse | null> {
    const testimonial = await Testimonial.findByPk(id);
    
    if (!testimonial) return null;
    
    await testimonial.update(data);
    
    const result = testimonial.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete a testimonial
   */
  async deleteTestimonial(id: number): Promise<boolean> {
    const testimonial = await Testimonial.findByPk(id);
    
    if (!testimonial) return false;
    
    await testimonial.destroy();
    
    return true;
  }

  /**
   * Get published testimonials
   */
  async getPublishedTestimonials(): Promise<TestimonialResponse[]> {
    const testimonials = await Testimonial.findAll({
      where: { status: 'published' },
      attributes: ['id', 'name', 'content', 'image', 'company', 'status'],
      order: [['created_at', 'DESC']]
    });

    return testimonials.map(testimonial => testimonial.get({ plain: true }));
  }

  /**
   * Search testimonials by name, content, or company
   */
  async searchTestimonials(query: string): Promise<TestimonialResponse[]> {
    const testimonials = await Testimonial.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { content: { [Op.like]: `%${query}%` } },
          { company: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: ['id', 'name', 'content', 'image', 'company', 'status'],
      order: [['created_at', 'DESC']]
    });

    return testimonials.map(testimonial => testimonial.get({ plain: true }));
  }

  /**
   * Get testimonials by company
   */
  async getTestimonialsByCompany(company: string): Promise<TestimonialResponse[]> {
    const testimonials = await Testimonial.findAll({
      where: { 
        company: { [Op.like]: `%${company}%` },
        status: 'published'
      },
      attributes: ['id', 'name', 'content', 'image', 'company', 'status'],
      order: [['created_at', 'DESC']]
    });

    return testimonials.map(testimonial => testimonial.get({ plain: true }));
  }

  /**
   * Get random testimonials
   */
  async getRandomTestimonials(limit: number = 5): Promise<TestimonialResponse[]> {
    const testimonials = await Testimonial.findAll({
      where: { status: 'published' },
      attributes: ['id', 'name', 'content', 'image', 'company', 'status'],
      order: [['created_at', 'DESC']], // In production, use database-specific random ordering
      limit
    });

    return testimonials.map(testimonial => testimonial.get({ plain: true }));
  }
}

export default new TestimonialService();