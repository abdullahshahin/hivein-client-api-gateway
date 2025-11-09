"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const SimpleSliderService_1 = __importDefault(require("../services/SimpleSliderService"));
class SimpleSliderController {
    /**
     * @swagger
     * /api/simple-sliders:
     *   get:
     *     summary: Get all simple sliders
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
     *         name: status
     *         schema:
     *           type: string
     *         description: Filter by status
     *     responses:
     *       200:
     *         description: A list of simple sliders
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
     *                     $ref: '#/components/schemas/SimpleSlider'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    async getAllSliders(req, res) {
        try {
            const { page, limit, status } = req.query;
            const filter = {};
            if (status)
                filter.status = status;
            const sliders = await SimpleSliderService_1.default.getAllSliders({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: sliders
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
     * /api/simple-sliders/{id}:
     *   get:
     *     summary: Get simple slider by ID with items
     *     tags: [SimpleSliders]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Slider ID
     *     responses:
     *       200:
     *         description: Slider details with items
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/SimpleSlider'
     *       400:
     *         description: Invalid slider ID
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Slider not found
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
    async getSliderById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid slider ID'
                });
                return;
            }
            const slider = await SimpleSliderService_1.default.getSliderById(id);
            if (!slider) {
                res.status(404).json({
                    status: 'error',
                    message: 'Slider not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: slider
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
     * /api/simple-sliders/key/{key}:
     *   get:
     *     summary: Get simple slider by key with items
     *     tags: [SimpleSliders]
     *     parameters:
     *       - in: path
     *         name: key
     *         required: true
     *         schema:
     *           type: string
     *         description: Slider key
     *     responses:
     *       200:
     *         description: Slider details with items
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/SimpleSlider'
     *       400:
     *         description: Slider key is required
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Slider not found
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
    async getSliderByKey(req, res) {
        try {
            const key = req.params.key;
            if (!key) {
                res.status(400).json({
                    status: 'error',
                    message: 'Slider key is required'
                });
                return;
            }
            const slider = await SimpleSliderService_1.default.getSliderByKey(key);
            if (!slider) {
                res.status(404).json({
                    status: 'error',
                    message: 'Slider not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: slider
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
     * /api/simple-sliders:
     *   post:
     *     summary: Create a new simple slider
     *     tags: [SimpleSliders]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - name
     *               - key
     *             properties:
     *               name:
     *                 type: string
     *                 maxLength: 120
     *                 description: Slider name
     *                 example: "Homepage Banner"
     *               key:
     *                 type: string
     *                 maxLength: 120
     *                 description: Slider key (must be unique)
     *                 example: "homepage_banner"
     *               description:
     *                 type: string
     *                 maxLength: 255
     *                 description: Slider description
     *                 example: "Main banner slider for homepage"
     *               status:
     *                 type: string
     *                 maxLength: 60
     *                 description: Slider status
     *                 enum: [published, draft]
     *                 example: "published"
     *     responses:
     *       201:
     *         description: Created slider
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/SimpleSlider'
     *                 message:
     *                   type: string
     *                   example: Slider created successfully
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
    async createSlider(req, res) {
        try {
            const { name, key, description, status } = req.body;
            if (!name || !key) {
                res.status(400).json({
                    status: 'error',
                    message: 'Name and key are required'
                });
                return;
            }
            const slider = await SimpleSliderService_1.default.createSlider({
                name,
                key,
                description: description || null,
                status: status || 'published'
            });
            res.status(201).json({
                status: 'success',
                data: slider,
                message: 'Slider created successfully'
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
     * /api/simple-sliders/{id}:
     *   put:
     *     summary: Update a simple slider
     *     tags: [SimpleSliders]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Slider ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               name:
     *                 type: string
     *                 maxLength: 120
     *                 description: Slider name
     *                 example: "Homepage Banner Updated"
     *               key:
     *                 type: string
     *                 maxLength: 120
     *                 description: Slider key
     *                 example: "homepage_banner_v2"
     *               description:
     *                 type: string
     *                 maxLength: 255
     *                 description: Slider description
     *                 example: "Updated main banner slider for homepage"
     *               status:
     *                 type: string
     *                 maxLength: 60
     *                 description: Slider status
     *                 enum: [published, draft]
     *                 example: "published"
     *     responses:
     *       200:
     *         description: Updated slider
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/SimpleSlider'
     *                 message:
     *                   type: string
     *                   example: Slider updated successfully
     *       400:
     *         description: Bad request
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Slider not found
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
    async updateSlider(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const { name, key, description, status } = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid slider ID'
                });
                return;
            }
            const slider = await SimpleSliderService_1.default.updateSlider(id, {
                name,
                key,
                description,
                status
            });
            if (!slider) {
                res.status(404).json({
                    status: 'error',
                    message: 'Slider not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: slider,
                message: 'Slider updated successfully'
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
     * /api/simple-sliders/{id}:
     *   delete:
     *     summary: Delete a simple slider and its items
     *     tags: [SimpleSliders]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Slider ID
     *     responses:
     *       200:
     *         description: Slider deleted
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
     *                   example: Slider deleted successfully
     *       400:
     *         description: Bad request
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Slider not found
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
    async deleteSlider(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid slider ID'
                });
                return;
            }
            const success = await SimpleSliderService_1.default.deleteSlider(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Slider not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Slider deleted successfully'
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
exports.default = new SimpleSliderController();
