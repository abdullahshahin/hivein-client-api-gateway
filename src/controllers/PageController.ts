// controllers/PageController.ts
import { Request, Response } from 'express';
import PageService from '../services/PageService';
import { ShortcodeHelper, Shortcode } from '../utils/shortcodeHelper';

class PageController {
  /**
   * @swagger
   * /api/pages:
   *   get:
   *     summary: Get all pages
   *     tags: [Pages]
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
   *     responses:
   *       200:
   *         description: A list of pages with content_json field
   *       500:
   *         description: Server error
   */
  async getAllPages(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, status } = req.query;
      const filter: any = {};
      
      if (status) {
        filter.status = status;
      }
      
      const pages = await PageService.getAllPages({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        filter
      });
      
      res.status(200).json({
        status: 'success',
        data: pages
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
   * /api/pages/{id}:
   *   get:
   *     summary: Get page by ID
   *     tags: [Pages]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Page ID
   *     responses:
   *       200:
   *         description: Page details with content_json field
   *       404:
   *         description: Page not found
   *       500:
   *         description: Server error
   */
  async getPageById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid page ID'
        });
        return;
      }
      
      const page = await PageService.getPageById(id);
      
      if (!page) {
        res.status(404).json({
          status: 'error',
          message: 'Page not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: page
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
   * /api/pages:
   *   post:
   *     summary: Create a new page
   *     tags: [Pages]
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
   *               content:
   *                 type: string
   *                 description: Raw shortcode content
   *               content_json:
   *                 type: array
   *                 description: JSON representation of shortcodes
   *                 items:
   *                   type: object
   *                   properties:
   *                     name:
   *                       type: string
   *                     attributes:
   *                       type: object
   *               user_id:
   *                 type: integer
   *               image:
   *                 type: string
   *               template:
   *                 type: string
   *               description:
   *                 type: string
   *               status:
   *                 type: string
   *                 default: 'published'
   *     responses:
   *       201:
   *         description: Created page with content_json field
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async createPage(req: Request, res: Response): Promise<void> {
    try {
      const { 
        name, content, content_json, user_id, image, 
        template, description, status 
      } = req.body;
      
      if (!name) {
        res.status(400).json({
          status: 'error',
          message: 'Page name is required'
        });
        return;
      }
      
      const page = await PageService.createPage({
        name,
        content: content || null,
        content_json,
        user_id: user_id || null,
        image: image || null,
        template: template || null,
        description: description || null,
        status: status || 'published'
      });
      
      res.status(201).json({
        status: 'success',
        data: page,
        message: 'Page created successfully'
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
   * /api/pages/{id}:
   *   put:
   *     summary: Update a page
   *     tags: [Pages]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Page ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               content:
   *                 type: string
   *                 description: Raw shortcode content
   *               content_json:
   *                 type: array
   *                 description: JSON representation of shortcodes
   *                 items:
   *                   type: object
   *                   properties:
   *                     name:
   *                       type: string
   *                     attributes:
   *                       type: object
   *               user_id:
   *                 type: integer
   *               image:
   *                 type: string
   *               template:
   *                 type: string
   *               description:
   *                 type: string
   *               status:
   *                 type: string
   *     responses:
   *       200:
   *         description: Updated page with content_json field
   *       400:
   *         description: Bad request
   *       404:
   *         description: Page not found
   *       500:
   *         description: Server error
   */
  async updatePage(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { 
        name, content, content_json, user_id, image, 
        template, description, status 
      } = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid page ID'
        });
        return;
      }
      
      const page = await PageService.updatePage(id, {
        name,
        content,
        content_json,
        user_id,
        image,
        template,
        description,
        status
      });
      
      if (!page) {
        res.status(404).json({
          status: 'error',
          message: 'Page not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: page,
        message: 'Page updated successfully'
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
   * /api/pages/{id}:
   *   delete:
   *     summary: Delete a page
   *     tags: [Pages]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Page ID
   *     responses:
   *       200:
   *         description: Page deleted
   *       400:
   *         description: Bad request
   *       404:
   *         description: Page not found
   *       500:
   *         description: Server error
   */
  async deletePage(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid page ID'
        });
        return;
      }
      
      const success = await PageService.deletePage(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Page not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Page deleted successfully'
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
   * /api/pages/search:
   *   get:
   *     summary: Search pages by name or content
   *     tags: [Pages]
   *     parameters:
   *       - in: query
   *         name: q
   *         required: true
   *         schema:
   *           type: string
   *         description: Search query
   *     responses:
   *       200:
   *         description: A list of matching pages with content_json field
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async searchPages(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        res.status(400).json({
          status: 'error',
          message: 'Search query is required'
        });
        return;
      }
      
      const pages = await PageService.searchPages(query);
      
      res.status(200).json({
        status: 'success',
        data: pages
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
   * /api/pages/shortcodes/search:
   *   get:
   *     summary: Search pages by shortcode name
   *     tags: [Pages]
   *     parameters:
   *       - in: query
   *         name: shortcode
   *         required: true
   *         schema:
   *           type: string
   *         description: Shortcode name to search for
   *     responses:
   *       200:
   *         description: A list of pages containing the specified shortcode
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async searchPagesByShortcode(req: Request, res: Response): Promise<void> {
    try {
      const shortcodeName = req.query.shortcode as string;
      
      if (!shortcodeName) {
        res.status(400).json({
          status: 'error',
          message: 'Shortcode name is required'
        });
        return;
      }
      
      const pages = await PageService.searchPagesByShortcode(shortcodeName);
      
      res.status(200).json({
        status: 'success',
        data: pages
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
   * /api/pages/shortcodes/used:
   *   get:
   *     summary: Get all unique shortcode names used across all pages
   *     tags: [Pages]
   *     responses:
   *       200:
   *         description: A list of unique shortcode names
   *       500:
   *         description: Server error
   */
  async getUsedShortcodes(req: Request, res: Response): Promise<void> {
    try {
      const shortcodes = await PageService.getUsedShortcodes();
      
      res.status(200).json({
        status: 'success',
        data: shortcodes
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
   * /api/pages/shortcodes/validate:
   *   post:
   *     summary: Validate shortcode content
   *     tags: [Pages]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               content:
   *                 type: string
   *                 required: true
   *                 description: Shortcode content to validate
   *     responses:
   *       200:
   *         description: Validation result with parsed shortcodes
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async validateShortcodes(req: Request, res: Response): Promise<void> {
    try {
      const { content } = req.body;
      
      if (!content) {
        res.status(400).json({
          status: 'error',
          message: 'Content is required for validation'
        });
        return;
      }
      
      const validation = await PageService.validatePageShortcodes(content);
      
      res.status(200).json({
        status: 'success',
        data: validation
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
   * /api/pages/shortcodes/convert:
   *   post:
   *     summary: Convert between shortcode string and JSON formats
   *     tags: [Pages]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               content:
   *                 type: string
   *                 description: Shortcode string to convert to JSON
   *               content_json:
   *                 type: array
   *                 description: JSON array to convert to shortcode string
   *                 items:
   *                   type: object
   *                   properties:
   *                     name:
   *                       type: string
   *                     attributes:
   *                       type: object
   *     responses:
   *       200:
   *         description: Conversion result
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async convertShortcodes(req: Request, res: Response): Promise<void> {
    try {
      const { content, content_json } = req.body;
      
      if (!content && !content_json) {
        res.status(400).json({
          status: 'error',
          message: 'Either content or content_json is required'
        });
        return;
      }
      
      const result: any = {};
      
      if (content) {
        const { shortcodes, errors } = ShortcodeHelper.safeParseShortcodes(content);
        result.content_json = shortcodes;
        if (errors.length > 0) {
          result.parse_errors = errors;
        }
      }
      
      if (content_json) {
        const { content: generatedContent, errors } = ShortcodeHelper.safeGenerateShortcodes(content_json);
        result.content = generatedContent;
        if (errors.length > 0) {
          result.generation_errors = errors;
        }
      }
      
      res.status(200).json({
        status: 'success',
        data: result
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new PageController();