import { Post, Tag, Category, PostTag, PostCategory } from '../models';
import { PostAttributes, PostCreationAttributes } from '../models/Post';
import { PostResponse, QueryOptions } from '../types';
import { Op } from 'sequelize';

class PostService {
  /**
   * Get all posts with optional filtering
   */
  async getAllPosts(options?: QueryOptions): Promise<PostResponse[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const posts = await Post.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: [
        'id', 'name', 'description', 'content', 'status', 'author_id', 
        'author_type', 'is_featured', 'image', 'views', 'format_type', 'created_at'
      ],
      include: [
        {
          model: Tag,
          as: 'tags',
          attributes: ['id', 'name', 'description'],
          through: { attributes: [] }
        },
        {
          model: Category,
          as: 'categories',
          attributes: ['id', 'name', 'description'],
          through: { attributes: [] }
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return posts.map(post => {
      const result = post.get({ plain: true });
      delete result.created_at;
      delete result.updated_at;
      return result;
    });
  }

  /**
   * Get post by ID
   */
  async getPostById(id: number): Promise<PostResponse | null> {
    const post = await Post.findByPk(id, {
      attributes: [
        'id', 'name', 'description', 'content', 'status', 'author_id', 
        'author_type', 'is_featured', 'image', 'views', 'format_type'
      ],
      include: [
        {
          model: Tag,
          as: 'tags',
          attributes: ['id', 'name', 'description'],
          through: { attributes: [] }
        },
        {
          model: Category,
          as: 'categories',
          attributes: ['id', 'name', 'description'],
          through: { attributes: [] }
        }
      ]
    });

    if (!post) return null;
    
    const result = post.get({ plain: true });
    delete result.created_at;
    delete result.updated_at;
    
    return result;
  }

  /**
   * Create a new post
   */
  async createPost(data: PostCreationAttributes & { tag_ids?: number[], category_ids?: number[] }): Promise<PostResponse> {
    const { tag_ids, category_ids, ...postData } = data;
    
    const post = await Post.create(postData);
    
    // Add tags if provided
    if (tag_ids && tag_ids.length > 0) {
      await this.updatePostTags(post.id, tag_ids);
    }
    
    // Add categories if provided
    if (category_ids && category_ids.length > 0) {
      await this.updatePostCategories(post.id, category_ids);
    }
    
    return this.getPostById(post.id) as Promise<PostResponse>;
  }

  /**
   * Update an existing post
   */
  async updatePost(id: number, data: Partial<PostAttributes> & { tag_ids?: number[], category_ids?: number[] }): Promise<PostResponse | null> {
    const { tag_ids, category_ids, ...postData } = data;
    
    const post = await Post.findByPk(id);
    
    if (!post) return null;
    
    await post.update(postData);
    
    // Update tags if provided
    if (tag_ids !== undefined) {
      await this.updatePostTags(id, tag_ids);
    }
    
    // Update categories if provided
    if (category_ids !== undefined) {
      await this.updatePostCategories(id, category_ids);
    }
    
    return this.getPostById(id);
  }

  /**
   * Delete a post
   */
  async deletePost(id: number): Promise<boolean> {
    const post = await Post.findByPk(id);
    
    if (!post) return false;
    
    // Delete related post-tag and post-category relationships
    await PostTag.destroy({ where: { post_id: id } });
    await PostCategory.destroy({ where: { post_id: id } });
    
    await post.destroy();
    
    return true;
  }

  /**
   * Search posts by name, description, or content
   */
  async searchPosts(query: string): Promise<PostResponse[]> {
    const posts = await Post.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { description: { [Op.like]: `%${query}%` } },
          { content: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: [
        'id', 'name', 'description', 'content', 'status', 'author_id', 
        'author_type', 'is_featured', 'image', 'views', 'format_type'
      ],
      include: [
        {
          model: Tag,
          as: 'tags',
          attributes: ['id', 'name', 'description'],
          through: { attributes: [] }
        },
        {
          model: Category,
          as: 'categories',
          attributes: ['id', 'name', 'description'],
          through: { attributes: [] }
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return posts.map(post => {
      const result = post.get({ plain: true });
      delete result.created_at;
      delete result.updated_at;
      return result;
    });
  }

  /**
   * Get featured posts
   */
  async getFeaturedPosts(limit: number = 10): Promise<PostResponse[]> {
    const posts = await Post.findAll({
      where: { 
        is_featured: 1,
        status: 'published'
      },
      limit,
      attributes: [
        'id', 'name', 'description', 'content', 'status', 'author_id', 
        'author_type', 'is_featured', 'image', 'views', 'format_type'
      ],
      include: [
        {
          model: Tag,
          as: 'tags',
          attributes: ['id', 'name', 'description'],
          through: { attributes: [] }
        },
        {
          model: Category,
          as: 'categories',
          attributes: ['id', 'name', 'description'],
          through: { attributes: [] }
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return posts.map(post => {
      const result = post.get({ plain: true });
      delete result.created_at;
      delete result.updated_at;
      return result;
    });
  }

  /**
   * Increment view count for a post
   */
  async incrementViews(id: number): Promise<PostResponse | null> {
    const post = await Post.findByPk(id);
    
    if (!post) return null;
    
    await post.increment('views', { by: 1 });
    
    return this.getPostById(id);
  }

  /**
   * Update post tags
   */
  async updatePostTags(postId: number, tagIds: number[]): Promise<PostResponse | null> {
    const post = await Post.findByPk(postId);
    
    if (!post) return null;
    
    // Remove existing relationships
    await PostTag.destroy({ where: { post_id: postId } });
    
    // Add new relationships
    if (tagIds.length > 0) {
      const relationships = tagIds.map(tagId => ({
        post_id: postId,
        tag_id: tagId
      }));
      
      await PostTag.bulkCreate(relationships);
    }
    
    return this.getPostById(postId);
  }

  /**
   * Update post categories
   */
  async updatePostCategories(postId: number, categoryIds: number[]): Promise<PostResponse | null> {
    const post = await Post.findByPk(postId);
    
    if (!post) return null;
    
    // Remove existing relationships
    await PostCategory.destroy({ where: { post_id: postId } });
    
    // Add new relationships
    if (categoryIds.length > 0) {
      const relationships = categoryIds.map(categoryId => ({
        post_id: postId,
        category_id: categoryId
      }));
      
      await PostCategory.bulkCreate(relationships);
    }
    
    return this.getPostById(postId);
  }

  /**
   * Get published posts
   */
  async getPublishedPosts(limit?: number): Promise<PostResponse[]> {
    const posts = await Post.findAll({
      where: { status: 'published' },
      limit: limit || undefined,
      attributes: [
        'id', 'name', 'description', 'content', 'status', 'author_id', 
        'author_type', 'is_featured', 'image', 'views', 'format_type'
      ],
      include: [
        {
          model: Tag,
          as: 'tags',
          attributes: ['id', 'name', 'description'],
          through: { attributes: [] }
        },
        {
          model: Category,
          as: 'categories',
          attributes: ['id', 'name', 'description'],
          through: { attributes: [] }
        }
      ],
      order: [['created_at', 'DESC']]
    });

    return posts.map(post => {
      const result = post.get({ plain: true });
      delete result.created_at;
      delete result.updated_at;
      return result;
    });
  }
}

export default new PostService();