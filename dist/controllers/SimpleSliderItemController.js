"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const SimpleSliderItemService_1 = __importDefault(require("../services/SimpleSliderItemService"));
class SimpleSliderItemController {
    /**
     * @swagger
     * /api/simple-slider-items:
     *   get:
     *     summary: Get all simple slider items
     *     tags: [SimpleSliders]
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
     *         name: simple_slider_id
     *         schema:
     *           type: integer
     *         description: Filter by slider ID
     *     responses:
     *       200:
     *         description: A list of simple slider items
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
     *                     $ref: '#/components/schemas/SimpleSliderItem'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    async getAllItems(req, res) {
        try {
            const { page, limit, simple_slider_id } = req.query;
            const filter = {};
            if (simple_slider_id)
                filter.simple_slider_id = simple_slider_id;
            const items = await SimpleSliderItemService_1.default.getAllItems({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: items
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
     * /api/simple-slider-items/{id}:
     *   get:
     *     summary: Get simple slider item by ID
     *     tags: [SimpleSliders]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Slider item ID
     *     responses:
     *       200:
     *         description: Slider item details
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/SimpleSliderItem'
     *       400:
     *         description: Invalid item ID
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Item not found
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
    async getItemById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid item ID'
                });
                return;
            }
            const item = await SimpleSliderItemService_1.default.getItemById(id);
            if (!item) {
                res.status(404).json({
                    status: 'error',
                    message: 'Item not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: item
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
     * /api/simple-slider-items/slider/{sliderId}:
     *   get:
     *     summary: Get slider items by slider ID
     *     tags: [SimpleSliders]
     *     parameters:
     *       - in: path
     *         name: sliderId
     *         required: true
     *         schema:
     *           type: integer
     *         description: Slider ID
     *     responses:
     *       200:
     *         description: List of slider items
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
     *                     $ref: '#/components/schemas/SimpleSliderItem'
     *       400:
     *         description: Invalid slider ID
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
    async getItemsBySlider(req, res) {
        try {
            const sliderId = parseInt(req.params.sliderId || '0');
            if (isNaN(sliderId) || sliderId <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid slider ID'
                });
                return;
            }
            const items = await SimpleSliderItemService_1.default.getItemsBySlider(sliderId);
            res.status(200).json({
                status: 'success',
                data: items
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
     * /api/simple-slider-items:
     *   post:
     *     summary: Create a new simple slider item
     *     tags: [SimpleSliders]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - simple_slider_id
     *               - image
     *             properties:
     *               simple_slider_id:
     *                 type: integer
     *                 description: Slider ID
     *                 example: 1
     *               title:
     *                 type: string
     *                 maxLength: 255
     *                 description: Item title
     *                 example: "Welcome to Our Website"
     *               image:
     *                 type: string
     *                 maxLength: 255
     *                 description: Image URL (required)
     *                 example: "/images/slider/banner1.jpg"
     *               link:
     *                 type: string
     *                 maxLength: 255
     *                 description: Link URL
     *                 example: "/about-us"
     *               description:
     *                 type: string
     *                 description: Item description
     *                 example: "Discover our amazing products and services"
     *               order:
     *                 type: integer
     *                 minimum: 0
     *                 description: Display order
     *                 example: 1
     *     responses:
     *       201:
     *         description: Created slider item
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/SimpleSliderItem'
     *                 message:
     *                   type: string
     *                   example: Slider item created successfully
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
    async createItem(req, res) {
        try {
            const { simple_slider_id, title, image, link, description, order } = req.body;
            if (!simple_slider_id || !image) {
                res.status(400).json({
                    status: 'error',
                    message: 'Slider ID and image are required'
                });
                return;
            }
            const item = await SimpleSliderItemService_1.default.createItem({
                simple_slider_id,
                title: title || null,
                image,
                link: link || null,
                description: description || null,
                order: order || 0
            });
            res.status(201).json({
                status: 'success',
                data: item,
                message: 'Slider item created successfully'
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
     * /api/simple-slider-items/{id}:
     *   put:
     *     summary: Update a simple slider item
     *     tags: [SimpleSliders]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Slider item ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               simple_slider_id:
     *                 type: integer
     *                 description: Slider ID
     *                 example: 1
     *               title:
     *                 type: string
     *                 maxLength: 255
     *                 description: Item title
     *                 example: "Updated Welcome Message"
     *               image:
     *                 type: string
     *                 maxLength: 255
     *                 description: Image URL
     *                 example: "/images/slider/banner1-updated.jpg"
     *               link:
     *                 type: string
     *                 maxLength: 255
     *                 description: Link URL
     *                 example: "/contact-us"
     *               description:
     *                 type: string
     *                 description: Item description
     *                 example: "Updated description for our services"
     *               order:
     *                 type: integer
     *                 minimum: 0
     *                 description: Display order
     *                 example: 2
     *     responses:
     *       200:
     *         description: Updated slider item
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/SimpleSliderItem'
     *                 message:
     *                   type: string
     *                   example: Slider item updated successfully
     *       400:
     *         description: Bad request
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Item not found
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
    async updateItem(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const { simple_slider_id, title, image, link, description, order } = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid item ID'
                });
                return;
            }
            const item = await SimpleSliderItemService_1.default.updateItem(id, {
                simple_slider_id,
                title,
                image,
                link,
                description,
                order
            });
            if (!item) {
                res.status(404).json({
                    status: 'error',
                    message: 'Item not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: item,
                message: 'Slider item updated successfully'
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
     * /api/simple-slider-items/{id}:
     *   delete:
     *     summary: Delete a simple slider item
     *     tags: [SimpleSliders]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Slider item ID
     *     responses:
     *       200:
     *         description: Slider item deleted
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
     *                   example: Slider item deleted successfully
     *       400:
     *         description: Bad request
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Item not found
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
    async deleteItem(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid item ID'
                });
                return;
            }
            const success = await SimpleSliderItemService_1.default.deleteItem(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Item not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Slider item deleted successfully'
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
exports.default = new SimpleSliderItemController();
