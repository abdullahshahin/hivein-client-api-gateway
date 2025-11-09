import { Request, Response } from 'express';
import WidgetService from '../services/WidgetService';

class WidgetController {
  /**
   * @swagger
   * /api/widgets:
   *   get:
   *     summary: Get all widgets
   *     tags: [Widgets]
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
   *         name: sidebar_id
   *         schema:
   *           type: string
   *         description: Filter by sidebar ID
   *       - in: query
   *         name: theme
   *         schema:
   *           type: string
   *         description: Filter by theme
   *     responses:
   *       200:
   *         description: A list of widgets
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 status:
   *                   type: string
   *                   example: success
   *                 data:
   *                   type: array
   *                   items:
   *                     $ref: '#/components/schemas/Widget'
   *       500:
   *         description: Server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   */
  async getAllWidgets(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, sidebar_id, theme } = req.query;
      const filter: any = {};
      
      if (sidebar_id) filter.sidebar_id = sidebar_id;
      if (theme) filter.theme = theme;
      
      const widgets = await WidgetService.getAllWidgets({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        filter
      });
      
      res.status(200).json({
        status: 'success',
        data: widgets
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
   * /api/widgets/{id}:
   *   get:
   *     summary: Get widget by ID
   *     tags: [Widgets]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Widget ID
   *     responses:
   *       200:
   *         description: Widget details
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 status:
   *                   type: string
   *                   example: success
   *                 data:
   *                   $ref: '#/components/schemas/Widget'
   *       400:
   *         description: Invalid widget ID
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   *       404:
   *         description: Widget not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   *       500:
   *         description: Server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   */
  async getWidgetById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid widget ID'
        });
        return;
      }
      
      const widget = await WidgetService.getWidgetById(id);
      
      if (!widget) {
        res.status(404).json({
          status: 'error',
          message: 'Widget not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: widget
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
   * /api/widgets:
   *   post:
   *     summary: Create a new widget
   *     tags: [Widgets]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - widget_id
   *               - sidebar_id
   *               - theme
   *             properties:
   *               widget_id:
   *                 type: string
   *                 maxLength: 120
   *                 description: Widget identifier
   *                 example: "recent_posts"
   *               sidebar_id:
   *                 type: string
   *                 maxLength: 120
   *                 description: Sidebar identifier
   *                 example: "primary_sidebar"
   *               theme:
   *                 type: string
   *                 maxLength: 120
   *                 description: Theme name
   *                 example: "default"
   *               position:
   *                 type: integer
   *                 minimum: 0
   *                 description: Widget position
   *                 example: 1
   *               data:
   *                 type: string
   *                 description: Widget configuration data (JSON)
   *                 example: "{\"title\":\"Recent Posts\",\"count\":5}"
   *     responses:
   *       201:
   *         description: Created widget
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 status:
   *                   type: string
   *                   example: success
   *                 data:
   *                   $ref: '#/components/schemas/Widget'
   *                 message:
   *                   type: string
   *                   example: Widget created successfully
   *       400:
   *         description: Bad request
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   *       500:
   *         description: Server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   */
  async createWidget(req: Request, res: Response): Promise<void> {
    try {
      const { widget_id, sidebar_id, theme, position, data } = req.body;
      
      if (!widget_id || !sidebar_id || !theme) {
        res.status(400).json({
          status: 'error',
          message: 'Widget ID, sidebar ID, and theme are required'
        });
        return;
      }
      
      const widget = await WidgetService.createWidget({
        widget_id,
        sidebar_id,
        theme,
        position: position || 0,
        data: data || null
      });
      
      res.status(201).json({
        status: 'success',
        data: widget,
        message: 'Widget created successfully'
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
   * /api/widgets/{id}:
   *   put:
   *     summary: Update a widget
   *     tags: [Widgets]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Widget ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               widget_id:
   *                 type: string
   *                 maxLength: 120
   *                 description: Widget identifier
   *                 example: "recent_posts"
   *               sidebar_id:
   *                 type: string
   *                 maxLength: 120
   *                 description: Sidebar identifier
   *                 example: "primary_sidebar"
   *               theme:
   *                 type: string
   *                 maxLength: 120
   *                 description: Theme name
   *                 example: "default"
   *               position:
   *                 type: integer
   *                 minimum: 0
   *                 description: Widget position
   *                 example: 2
   *               data:
   *                 type: string
   *                 description: Widget configuration data (JSON)
   *                 example: "{\"title\":\"Latest Posts\",\"count\":10}"
   *     responses:
   *       200:
   *         description: Updated widget
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 status:
   *                   type: string
   *                   example: success
   *                 data:
   *                   $ref: '#/components/schemas/Widget'
   *                 message:
   *                   type: string
   *                   example: Widget updated successfully
   *       400:
   *         description: Bad request
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   *       404:
   *         description: Widget not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   *       500:
   *         description: Server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   */
  async updateWidget(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { widget_id, sidebar_id, theme, position, data } = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid widget ID'
        });
        return;
      }
      
      const widget = await WidgetService.updateWidget(id, {
        widget_id,
        sidebar_id,
        theme,
        position,
        data
      });
      
      if (!widget) {
        res.status(404).json({
          status: 'error',
          message: 'Widget not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: widget,
        message: 'Widget updated successfully'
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
   * /api/widgets/{id}:
   *   delete:
   *     summary: Delete a widget
   *     tags: [Widgets]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Widget ID
   *     responses:
   *       200:
   *         description: Widget deleted
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 status:
   *                   type: string
   *                   example: success
   *                 message:
   *                   type: string
   *                   example: Widget deleted successfully
   *       400:
   *         description: Bad request
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   *       404:
   *         description: Widget not found
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   *       500:
   *         description: Server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   */
  async deleteWidget(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid widget ID'
        });
        return;
      }
      
      const success = await WidgetService.deleteWidget(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Widget not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Widget deleted successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new WidgetController();