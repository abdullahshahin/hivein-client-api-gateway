"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const SettingService_1 = __importDefault(require("../services/SettingService"));
class SettingController {
    /**
     * @swagger
     * /api/settings:
     *   get:
     *     summary: Get all settings
     *     tags: [Settings]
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
     *     responses:
     *       200:
     *         description: A list of settings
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
     *                     $ref: '#/components/schemas/Setting'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    async getAllSettings(req, res) {
        try {
            const { page, limit } = req.query;
            const settings = await SettingService_1.default.getAllSettings({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
            });
            res.status(200).json({
                status: 'success',
                data: settings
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
     * /api/settings/{id}:
     *   get:
     *     summary: Get setting by ID
     *     tags: [Settings]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Setting ID
     *     responses:
     *       200:
     *         description: Setting details
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/Setting'
     *       400:
     *         description: Invalid setting ID
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Setting not found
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
    async getSettingById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid setting ID'
                });
                return;
            }
            const setting = await SettingService_1.default.getSettingById(id);
            if (!setting) {
                res.status(404).json({
                    status: 'error',
                    message: 'Setting not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: setting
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
     * /api/settings/key/{key}:
     *   get:
     *     summary: Get setting by key
     *     tags: [Settings]
     *     parameters:
     *       - in: path
     *         name: key
     *         required: true
     *         schema:
     *           type: string
     *         description: Setting key
     *     responses:
     *       200:
     *         description: Setting details
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/Setting'
     *       400:
     *         description: Setting key is required
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Setting not found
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
    async getSettingByKey(req, res) {
        try {
            const key = req.params.key;
            if (!key) {
                res.status(400).json({
                    status: 'error',
                    message: 'Setting key is required'
                });
                return;
            }
            const setting = await SettingService_1.default.getSettingByKey(key);
            if (!setting) {
                res.status(404).json({
                    status: 'error',
                    message: 'Setting not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: setting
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
     * /api/settings:
     *   post:
     *     summary: Create a new setting
     *     tags: [Settings]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - key
     *             properties:
     *               key:
     *                 type: string
     *                 maxLength: 255
     *                 description: Setting key (must be unique)
     *                 example: "site_name"
     *               value:
     *                 type: string
     *                 description: Setting value
     *                 example: "My Website"
     *     responses:
     *       201:
     *         description: Created setting
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/Setting'
     *                 message:
     *                   type: string
     *                   example: Setting created successfully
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
    async createSetting(req, res) {
        try {
            const { key, value } = req.body;
            if (!key) {
                res.status(400).json({
                    status: 'error',
                    message: 'Key is required'
                });
                return;
            }
            const setting = await SettingService_1.default.createSetting({
                key,
                value: value || null
            });
            res.status(201).json({
                status: 'success',
                data: setting,
                message: 'Setting created successfully'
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
     * /api/settings/{id}:
     *   put:
     *     summary: Update a setting
     *     tags: [Settings]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Setting ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               key:
     *                 type: string
     *                 maxLength: 255
     *                 description: Setting key
     *                 example: "site_name"
     *               value:
     *                 type: string
     *                 description: Setting value
     *                 example: "Updated Website Name"
     *     responses:
     *       200:
     *         description: Updated setting
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/Setting'
     *                 message:
     *                   type: string
     *                   example: Setting updated successfully
     *       400:
     *         description: Bad request
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Setting not found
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
    async updateSetting(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const { key, value } = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid setting ID'
                });
                return;
            }
            const setting = await SettingService_1.default.updateSetting(id, {
                key,
                value
            });
            if (!setting) {
                res.status(404).json({
                    status: 'error',
                    message: 'Setting not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: setting,
                message: 'Setting updated successfully'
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
     * /api/settings/{id}:
     *   delete:
     *     summary: Delete a setting
     *     tags: [Settings]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Setting ID
     *     responses:
     *       200:
     *         description: Setting deleted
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
     *                   example: Setting deleted successfully
     *       400:
     *         description: Bad request
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Setting not found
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
    async deleteSetting(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid setting ID'
                });
                return;
            }
            const success = await SettingService_1.default.deleteSetting(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Setting not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Setting deleted successfully'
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
     * /api/settings/search:
     *   get:
     *     summary: Search settings by key or value
     *     tags: [Settings]
     *     parameters:
     *       - in: query
     *         name: q
     *         required: true
     *         schema:
     *           type: string
     *         description: Search query
     *         example: "site"
     *     responses:
     *       200:
     *         description: A list of matching settings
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
     *                     $ref: '#/components/schemas/Setting'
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
    async searchSettings(req, res) {
        try {
            const query = req.query.q;
            if (!query) {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            const settings = await SettingService_1.default.searchSettings(query);
            res.status(200).json({
                status: 'success',
                data: settings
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
exports.default = new SettingController();
