"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const PageService_1 = __importDefault(require("../services/PageService"));
const shortcodeHelper_1 = require("../utils/shortcodeHelper");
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
    async getAllPages(req, res) {
        try {
            const { page, limit, status } = req.query;
            const filter = {};
            if (status) {
                filter.status = status;
            }
            const pages = await PageService_1.default.getAllPages({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: pages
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
    async getPageById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid page ID'
                });
                return;
            }
            const page = await PageService_1.default.getPageById(id);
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
    async createPage(req, res) {
        try {
            const { name, content, content_json, user_id, image, template, description, status } = req.body;
            if (!name) {
                res.status(400).json({
                    status: 'error',
                    message: 'Page name is required'
                });
                return;
            }
            const page = await PageService_1.default.createPage({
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
    async updatePage(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const { name, content, content_json, user_id, image, template, description, status } = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid page ID'
                });
                return;
            }
            const page = await PageService_1.default.updatePage(id, {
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
    async deletePage(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid page ID'
                });
                return;
            }
            const success = await PageService_1.default.deletePage(id);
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
    async searchPages(req, res) {
        try {
            const query = req.query.q;
            if (!query) {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            const pages = await PageService_1.default.searchPages(query);
            res.status(200).json({
                status: 'success',
                data: pages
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
    async searchPagesByShortcode(req, res) {
        try {
            const shortcodeName = req.query.shortcode;
            if (!shortcodeName) {
                res.status(400).json({
                    status: 'error',
                    message: 'Shortcode name is required'
                });
                return;
            }
            const pages = await PageService_1.default.searchPagesByShortcode(shortcodeName);
            res.status(200).json({
                status: 'success',
                data: pages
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
    async getUsedShortcodes(req, res) {
        try {
            const shortcodes = await PageService_1.default.getUsedShortcodes();
            res.status(200).json({
                status: 'success',
                data: shortcodes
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
    async validateShortcodes(req, res) {
        try {
            const { content } = req.body;
            if (!content) {
                res.status(400).json({
                    status: 'error',
                    message: 'Content is required for validation'
                });
                return;
            }
            const validation = await PageService_1.default.validatePageShortcodes(content);
            res.status(200).json({
                status: 'success',
                data: validation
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
    async convertShortcodes(req, res) {
        try {
            const { content, content_json } = req.body;
            if (!content && !content_json) {
                res.status(400).json({
                    status: 'error',
                    message: 'Either content or content_json is required'
                });
                return;
            }
            const result = {};
            if (content) {
                const { shortcodes, errors } = shortcodeHelper_1.ShortcodeHelper.safeParseShortcodes(content);
                result.content_json = shortcodes;
                if (errors.length > 0) {
                    result.parse_errors = errors;
                }
            }
            if (content_json) {
                const { content: generatedContent, errors } = shortcodeHelper_1.ShortcodeHelper.safeGenerateShortcodes(content_json);
                result.content = generatedContent;
                if (errors.length > 0) {
                    result.generation_errors = errors;
                }
            }
            res.status(200).json({
                status: 'success',
                data: result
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
exports.default = new PageController();
