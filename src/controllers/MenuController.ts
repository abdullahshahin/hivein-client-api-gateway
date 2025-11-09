import { Request, Response } from 'express';
import MenuService from '../services/MenuService';

class MenuController {
  /**
   * @swagger
   * /api/menus:
   *   get:
   *     summary: Get all menus
   *     tags: [Menus]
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
   *         description: A list of menus
   *       500:
   *         description: Server error
   */
  async getAllMenus(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, status } = req.query;
      const filter: any = {};
      
      if (status) {
        filter.status = status;
      }
      
      const menus = await MenuService.getAllMenus({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        filter
      });
      
      res.status(200).json({
        status: 'success',
        data: menus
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
   * /api/menus/{id}:
   *   get:
   *     summary: Get menu by ID with nested nodes
   *     tags: [Menus]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Menu ID
   *     responses:
   *       200:
   *         description: Menu with nested nodes
   *       404:
   *         description: Menu not found
   *       500:
   *         description: Server error
   */
  async getMenuById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid menu ID'
        });
        return;
      }
      
      const menu = await MenuService.getMenuById(id);
      
      if (!menu) {
        res.status(404).json({
          status: 'error',
          message: 'Menu not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: menu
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
   * /api/menus/slug/{slug}:
   *   get:
   *     summary: Get menu by slug with nested nodes
   *     tags: [Menus]
   *     parameters:
   *       - in: path
   *         name: slug
   *         required: true
   *         schema:
   *           type: string
   *         description: Menu slug
   *     responses:
   *       200:
   *         description: Menu with nested nodes
   *       404:
   *         description: Menu not found
   *       500:
   *         description: Server error
   */
  async getMenuBySlug(req: Request, res: Response): Promise<void> {
    try {
      const slug = req.params.slug;
      
      if (!slug) {
        res.status(400).json({
          status: 'error',
          message: 'Menu slug is required'
        });
        return;
      }
      
      const menu = await MenuService.getMenuBySlug(slug);
      
      if (!menu) {
        res.status(404).json({
          status: 'error',
          message: 'Menu not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: menu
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
   * /api/menus:
   *   post:
   *     summary: Create a new menu
   *     tags: [Menus]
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
   *               slug:
   *                 type: string
   *               status:
   *                 type: string
   *                 default: 'published'
   *     responses:
   *       201:
   *         description: Created menu
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async createMenu(req: Request, res: Response): Promise<void> {
    try {
      const { name, slug, status } = req.body;
      
      if (!name) {
        res.status(400).json({
          status: 'error',
          message: 'Menu name is required'
        });
        return;
      }
      
      const menu = await MenuService.createMenu({
        name,
        slug: slug || null,
        status: status || 'published'
      });
      
      res.status(201).json({
        status: 'success',
        data: menu,
        message: 'Menu created successfully'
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
   * /api/menus/{id}:
   *   put:
   *     summary: Update a menu
   *     tags: [Menus]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Menu ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               slug:
   *                 type: string
   *               status:
   *                 type: string
   *     responses:
   *       200:
   *         description: Updated menu
   *       400:
   *         description: Bad request
   *       404:
   *         description: Menu not found
   *       500:
   *         description: Server error
   */
  async updateMenu(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { name, slug, status } = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid menu ID'
        });
        return;
      }
      
      const menu = await MenuService.updateMenu(id, {
        name,
        slug,
        status
      });
      
      if (!menu) {
        res.status(404).json({
          status: 'error',
          message: 'Menu not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: menu,
        message: 'Menu updated successfully'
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
   * /api/menus/{id}:
   *   delete:
   *     summary: Delete a menu and its nodes
   *     tags: [Menus]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Menu ID
   *     responses:
   *       200:
   *         description: Menu deleted
   *       400:
   *         description: Bad request
   *       404:
   *         description: Menu not found
   *       500:
   *         description: Server error
   */
  async deleteMenu(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid menu ID'
        });
        return;
      }
      
      const success = await MenuService.deleteMenu(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Menu not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Menu deleted successfully'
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
   * /api/menus/search:
   *   get:
   *     summary: Search menus by name or slug
   *     tags: [Menus]
   *     parameters:
   *       - in: query
   *         name: q
   *         required: true
   *         schema:
   *           type: string
   *         description: Search query
   *     responses:
   *       200:
   *         description: A list of matching menus
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async searchMenus(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        res.status(400).json({
          status: 'error',
          message: 'Search query is required'
        });
        return;
      }
      
      const menus = await MenuService.searchMenus(query);
      
      res.status(200).json({
        status: 'success',
        data: menus
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new MenuController();