import { Tag, Post, PostTag } from '../models';
import { TagAttributes, TagCreationAttributes } from '../models/Tag';
import { TagResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class TagService {
  /**
   * Get all tags with optional filtering
   */
  async getAllTags(options?: QueryOptions): Promise<TagResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const tags = await Tag.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: ['id', 'name', 'author_id', 'author_type', 'description', 'status'],
      order: [['name', 'ASC']]
    });

    return tags.map(tag => tag.get({ plain: true }));
  }

  /**
   * Get tag by ID
   */
  async getTagById(id: number): Promise<TagResponse | null> {
    const tag = await Tag.findByPk(id, {
      attributes: ['id', 'name', 'author_id', 'author_type', 'description', 'status'],
      include: [{
        model: Post,
        as: 'posts',
        attributes: ['id', 'name', 'description', 'status', 'is_featured', 'views'],
        through: { attributes: [] }
      }]
    });

    if (!tag) return null;
    
    return tag.get({ plain: true });
  }

  /**
   * Create a new tag
   */
  async createTag(data: TagCreationAttributes): Promise<TagResponse> {
    const tag = await Tag.create(data);
    
    const result = tag.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Update an existing tag
   */
  async updateTag(id: number, data: Partial<TagAttributes>): Promise<TagResponse | null> {
    const tag = await Tag.findByPk(id);
    
    if (!tag) return null;
    
    await tag.update(data);
    
    const result = tag.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Delete a tag
   */
  async deleteTag(id: number): Promise<boolean> {
    const tag = await Tag.findByPk(id);
    
    if (!tag) return false;
    
    // Delete related post-tag relationships
    await PostTag.destroy({ where: { tag_id: id } });
    
    await tag.destroy();
    
    return true;
  }

  /**
   * Search tags by name or description
   */
  async searchTags(query: string): Promise<TagResponse[]> {
    const tags = await Tag.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { description: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: ['id', 'name', 'author_id', 'author_type', 'description', 'status'],
      order: [['name', 'ASC']]
    });

    return tags.map(tag => tag.get({ plain: true }));
  }

  /**
   * Get tag with associated posts
   */
  async getTagWithPosts(id: number): Promise<TagResponse | null> {
    return this.getTagById(id);
  }

  /**
   * Get published tags
   */
  async getPublishedTags(): Promise<TagResponse[]> {
    const tags = await Tag.findAll({
      where: { status: 'published' },
      attributes: ['id', 'name', 'author_id', 'author_type', 'description', 'status'],
      order: [['name', 'ASC']]
    });

    return tags.map(tag => tag.get({ plain: true }));
  }
}

export default new TagService();