import { Request, Response } from 'express';
import PostService from '../services/PostService';

class PostController {
  /**
   * @swagger
   * /api/posts:
   *   get:
   *     summary: Get all posts
   *     tags: [Posts]
   *     parameters:
   *       - in: query
   *         name: page
   *         schema:
   *           type: integer
   *         description: Page number
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *         description: Number of items per page
   *       - in: query
   *         name: status
   *         schema:
   *           type: string
   *         description: Filter by status
   *       - in: query
   *         name: featured
   *         schema:
   *           type: boolean
   *         description: Filter by featured posts
   *       - in: query
   *         name: author_id
   *         schema:
   *           type: integer
   *         description: Filter by author ID
   *     responses:
   *       200:
   *         description: A list of posts
   *       500:
   *         description: Server error
   */
  async getAllPosts(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, status, featured, author_id } = req.query;
      const filter: any = {};
      
      if (status) filter.status = status;
      if (featured !== undefined) filter.is_featured = featured === 'true' ? 1 : 0;
      if (author_id) filter.author_id = parseInt(author_id as string);
      
      const posts = await PostService.getAllPosts({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        filter
      });
      
      res.status(200).json({
        status: 'success',
        data: posts
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/posts/{id}:
   *   get:
   *     summary: Get post by ID
   *     tags: [Posts]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Post ID
   *     responses:
   *       200:
   *         description: Post details with tags and categories
   *       404:
   *         description: Post not found
   *       500:
   *         description: Server error
   */
  async getPostById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid post ID'
        });
        return;
      }
      
      const post = await PostService.getPostById(id);
      
      if (!post) {
        res.status(404).json({
          status: 'error',
          message: 'Post not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: post
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/posts/featured:
   *   get:
   *     summary: Get featured posts
   *     tags: [Posts]
   *     parameters:
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *         description: Number of featured posts to return
   *     responses:
   *       200:
   *         description: A list of featured posts
   *       500:
   *         description: Server error
   */
  async getFeaturedPosts(req: Request, res: Response): Promise<void> {
    try {
      const { limit } = req.query;
      
      const posts = await PostService.getFeaturedPosts(
        limit ? parseInt(limit as string) : undefined
      );
      
      res.status(200).json({
        status: 'success',
        data: posts
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/posts:
   *   post:
   *     summary: Create a new post
   *     tags: [Posts]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *                 required: true
   *               description:
   *                 type: string
   *               content:
   *                 type: string
   *               status:
   *                 type: string
   *               author_id:
   *                 type: integer
   *               author_type:
   *                 type: string
   *               is_featured:
   *                 type: integer
   *               image:
   *                 type: string
   *               format_type:
   *                 type: string
   *               tag_ids:
   *                 type: array
   *                 items:
   *                   type: integer
   *               category_ids:
   *                 type: array
   *                 items:
   *                   type: integer
   *     responses:
   *       201:
   *         description: Created post
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async createPost(req: Request, res: Response): Promise<void> {
    try {
      const post = await PostService.createPost(req.body);
      
      res.status(201).json({
        status: 'success',
        data: post,
        message: 'Post created successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/posts/{id}:
   *   put:
   *     summary: Update a post
   *     tags: [Posts]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Post ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               description:
   *                 type: string
   *               content:
   *                 type: string
   *               status:
   *                 type: string
   *               author_id:
   *                 type: integer
   *               author_type:
   *                 type: string
   *               is_featured:
   *                 type: integer
   *               image:
   *                 type: string
   *               format_type:
   *                 type: string
   *               tag_ids:
   *                 type: array
   *                 items:
   *                   type: integer
   *               category_ids:
   *                 type: array
   *                 items:
   *                   type: integer
   *     responses:
   *       200:
   *         description: Updated post
   *       400:
   *         description: Bad request
   *       404:
   *         description: Post not found
   *       500:
   *         description: Server error
   */
  async updatePost(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid post ID'
        });
        return;
      }
      
      const post = await PostService.updatePost(id, req.body);
      
      if (!post) {
        res.status(404).json({
          status: 'error',
          message: 'Post not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: post,
        message: 'Post updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/posts/{id}:
   *   delete:
   *     summary: Delete a post
   *     tags: [Posts]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Post ID
   *     responses:
   *       200:
   *         description: Post deleted
   *       400:
   *         description: Bad request
   *       404:
   *         description: Post not found
   *       500:
   *         description: Server error
   */
  async deletePost(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid post ID'
        });
        return;
      }
      
      const success = await PostService.deletePost(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Post not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Post deleted successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/posts/search:
   *   get:
   *     summary: Search posts by name, description, or content
   *     tags: [Posts]
   *     parameters:
   *       - in: query
   *         name: q
   *         required: true
   *         schema:
   *           type: string
   *         description: Search query
   *     responses:
   *       200:
   *         description: A list of matching posts
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async searchPosts(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        res.status(400).json({
          status: 'error',
          message: 'Search query is required'
        });
        return;
      }
      
      const posts = await PostService.searchPosts(query);
      
      res.status(200).json({
        status: 'success',
        data: posts
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/posts/{id}/increment-views:
   *   post:
   *     summary: Increment post view count
   *     tags: [Posts]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Post ID
   *     responses:
   *       200:
   *         description: View count updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Post not found
   *       500:
   *         description: Server error
   */
  async incrementViews(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid post ID'
        });
        return;
      }
      
      const post = await PostService.incrementViews(id);
      
      if (!post) {
        res.status(404).json({
          status: 'error',
          message: 'Post not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: post,
        message: 'View count updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/posts/{id}/tags:
   *   put:
   *     summary: Update post tags
   *     tags: [Posts]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Post ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               tag_ids:
   *                 type: array
   *                 items:
   *                   type: integer
   *     responses:
   *       200:
   *         description: Post tags updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Post not found
   *       500:
   *         description: Server error
   */
  async updatePostTags(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { tag_ids } = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid post ID'
        });
        return;
      }
      
      const post = await PostService.updatePostTags(id, tag_ids || []);
      
      if (!post) {
        res.status(404).json({
          status: 'error',
          message: 'Post not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: post,
        message: 'Post tags updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }

  /**
   * @swagger
   * /api/posts/{id}/categories:
   *   put:
   *     summary: Update post categories
   *     tags: [Posts]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Post ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               category_ids:
   *                 type: array
   *                 items:
   *                   type: integer
   *     responses:
   *       200:
   *         description: Post categories updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Post not found
   *       500:
   *         description: Server error
   */
  async updatePostCategories(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { category_ids } = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid post ID'
        });
        return;
      }
      
      const post = await PostService.updatePostCategories(id, category_ids || []);
      
      if (!post) {
        res.status(404).json({
          status: 'error',
          message: 'Post not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: post,
        message: 'Post categories updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new PostController();