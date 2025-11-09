import { Request, Response } from 'express';
import MenuNodeService from '../services/MenuNodeService';

class MenuNodeController {
  /**
   * @swagger
   * /api/menu-nodes/menu/{menuId}:
   *   get:
   *     summary: Get all nodes for a menu
   *     tags: [MenuNodes]
   *     parameters:
   *       - in: path
   *         name: menuId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Menu ID
   *     responses:
   *       200:
   *         description: A list of menu nodes with hierarchy
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async getNodesByMenuId(req: Request, res: Response): Promise<void> {
    try {
      const menuId = parseInt(req.params.menuId || '0');
      
      if (isNaN(menuId) || menuId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid menu ID'
        });
        return;
      }
      
      const nodes = await MenuNodeService.getNodesByMenuId(menuId);
      
      res.status(200).json({
        status: 'success',
        data: nodes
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
   * /api/menu-nodes/{id}:
   *   get:
   *     summary: Get a menu node by ID with its children
   *     tags: [MenuNodes]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Menu Node ID
   *     responses:
   *       200:
   *         description: Menu node with its children
   *       400:
   *         description: Bad request
   *       404:
   *         description: Menu node not found
   *       500:
   *         description: Server error
   */
  async getNodeById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid menu node ID'
        });
        return;
      }
      
      const node = await MenuNodeService.getNodeById(id);
      
      if (!node) {
        res.status(404).json({
          status: 'error',
          message: 'Menu node not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: node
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
   * /api/menu-nodes:
   *   post:
   *     summary: Create a new menu node
   *     tags: [MenuNodes]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               menu_id:
   *                 type: integer
   *                 required: true
   *               parent_id:
   *                 type: integer
   *                 default: 0
   *               reference_id:
   *                 type: integer
   *               reference_type:
   *                 type: string
   *               url:
   *                 type: string
   *               icon_font:
   *                 type: string
   *               position:
   *                 type: integer
   *                 default: 0
   *               title:
   *                 type: string
   *               css_class:
   *                 type: string
   *               target:
   *                 type: string
   *                 default: '_self'
   *     responses:
   *       201:
   *         description: Created menu node
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async createNode(req: Request, res: Response): Promise<void> {
    try {
      const { 
        menu_id, parent_id, reference_id, reference_type, 
        url, icon_font, position, title, css_class, target 
      } = req.body;
      
      if (!menu_id) {
        res.status(400).json({
          status: 'error',
          message: 'Menu ID is required'
        });
        return;
      }
      
      const node = await MenuNodeService.createNode({
        menu_id,
        parent_id: parent_id || 0,
        reference_id: reference_id || null,
        reference_type: reference_type || null,
        url: url || null,
        icon_font: icon_font || null,
        position: position || 0,
        title: title || null,
        css_class: css_class || null,
        target: target || '_self',
        has_child: 0
      });
      
      res.status(201).json({
        status: 'success',
        data: node,
        message: 'Menu node created successfully'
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
   * /api/menu-nodes/{id}:
   *   put:
   *     summary: Update a menu node
   *     tags: [MenuNodes]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Menu Node ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               menu_id:
   *                 type: integer
   *               parent_id:
   *                 type: integer
   *               reference_id:
   *                 type: integer
   *               reference_type:
   *                 type: string
   *               url:
   *                 type: string
   *               icon_font:
   *                 type: string
   *               position:
   *                 type: integer
   *               title:
   *                 type: string
   *               css_class:
   *                 type: string
   *               target:
   *                 type: string
   *     responses:
   *       200:
   *         description: Updated menu node
   *       400:
   *         description: Bad request
   *       404:
   *         description: Menu node not found
   *       500:
   *         description: Server error
   */
  async updateNode(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { 
        menu_id, parent_id, reference_id, reference_type, 
        url, icon_font, position, title, css_class, target 
      } = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid menu node ID'
        });
        return;
      }
      
      const node = await MenuNodeService.updateNode(id, {
        menu_id,
        parent_id,
        reference_id,
        reference_type,
        url,
        icon_font,
        position,
        title,
        css_class,
        target
      });
      
      if (!node) {
        res.status(404).json({
          status: 'error',
          message: 'Menu node not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: node,
        message: 'Menu node updated successfully'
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
   * /api/menu-nodes/{id}:
   *   delete:
   *     summary: Delete a menu node and its children
   *     tags: [MenuNodes]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Menu Node ID
   *     responses:
   *       200:
   *         description: Menu node deleted
   *       400:
   *         description: Bad request
   *       404:
   *         description: Menu node not found
   *       500:
   *         description: Server error
   */
  async deleteNode(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid menu node ID'
        });
        return;
      }
      
      const success = await MenuNodeService.deleteNode(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Menu node not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Menu node deleted successfully'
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
   * /api/menu-nodes/positions:
   *   put:
   *     summary: Update positions of menu nodes
   *     tags: [MenuNodes]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               nodes:
   *                 type: array
   *                 items:
   *                   type: object
   *                   properties:
   *                     id:
   *                       type: integer
   *                       required: true
   *                     position:
   *                       type: integer
   *                       required: true
   *     responses:
   *       200:
   *         description: Positions updated
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async updatePositions(req: Request, res: Response): Promise<void> {
    try {
      const { nodes } = req.body;
      
      if (!nodes || !Array.isArray(nodes) || nodes.length === 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid nodes data'
        });
        return;
      }
      
      const success = await MenuNodeService.updatePositions(nodes);
      
      res.status(200).json({
        status: 'success',
        message: 'Node positions updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new MenuNodeController();