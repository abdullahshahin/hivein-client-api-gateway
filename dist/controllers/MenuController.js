"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const MenuService_1 = __importDefault(require("../services/MenuService"));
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
    async getAllMenus(req, res) {
        try {
            const { page, limit, status } = req.query;
            const filter = {};
            if (status) {
                filter.status = status;
            }
            const menus = await MenuService_1.default.getAllMenus({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: menus
            });
        }
        catch (error) {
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
    async getMenuById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid menu ID'
                });
                return;
            }
            const menu = await MenuService_1.default.getMenuById(id);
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
        }
        catch (error) {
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
    async getMenuBySlug(req, res) {
        try {
            const slug = req.params.slug;
            if (!slug) {
                res.status(400).json({
                    status: 'error',
                    message: 'Menu slug is required'
                });
                return;
            }
            const menu = await MenuService_1.default.getMenuBySlug(slug);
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
        }
        catch (error) {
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
    async createMenu(req, res) {
        try {
            const { name, slug, status } = req.body;
            if (!name) {
                res.status(400).json({
                    status: 'error',
                    message: 'Menu name is required'
                });
                return;
            }
            const menu = await MenuService_1.default.createMenu({
                name,
                slug: slug || null,
                status: status || 'published'
            });
            res.status(201).json({
                status: 'success',
                data: menu,
                message: 'Menu created successfully'
            });
        }
        catch (error) {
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
    async updateMenu(req, res) {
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
            const menu = await MenuService_1.default.updateMenu(id, {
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
        }
        catch (error) {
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
    async deleteMenu(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid menu ID'
                });
                return;
            }
            const success = await MenuService_1.default.deleteMenu(id);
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
        }
        catch (error) {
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
    async searchMenus(req, res) {
        try {
            const query = req.query.q;
            if (!query) {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            const menus = await MenuService_1.default.searchMenus(query);
            res.status(200).json({
                status: 'success',
                data: menus
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message
            });
        }
    }
}
exports.default = new MenuController();
