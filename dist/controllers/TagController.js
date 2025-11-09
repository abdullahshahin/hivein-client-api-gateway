"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const TagService_1 = __importDefault(require("../services/TagService"));
class TagController {
    /**
     * @swagger
     * /api/tags:
     *   get:
     *     summary: Get all tags
     *     tags: [Tags]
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
     *         name: author_id
     *         schema:
     *           type: integer
     *         description: Filter by author ID
     *     responses:
     *       200:
     *         description: A list of tags
     *       500:
     *         description: Server error
     */
    async getAllTags(req, res) {
        try {
            const { page, limit, status, author_id } = req.query;
            const filter = {};
            if (status)
                filter.status = status;
            if (author_id)
                filter.author_id = parseInt(author_id);
            const tags = await TagService_1.default.getAllTags({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: tags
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
     * /api/tags/{id}:
     *   get:
     *     summary: Get tag by ID
     *     tags: [Tags]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Tag ID
     *     responses:
     *       200:
     *         description: Tag details with associated posts
     *       404:
     *         description: Tag not found
     *       500:
     *         description: Server error
     */
    async getTagById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid tag ID'
                });
                return;
            }
            const tag = await TagService_1.default.getTagById(id);
            if (!tag) {
                res.status(404).json({
                    status: 'error',
                    message: 'Tag not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: tag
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
     * /api/tags:
     *   post:
     *     summary: Create a new tag
     *     tags: [Tags]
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
     *               author_id:
     *                 type: integer
     *               author_type:
     *                 type: string
     *               description:
     *                 type: string
     *               status:
     *                 type: string
     *     responses:
     *       201:
     *         description: Created tag
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async createTag(req, res) {
        try {
            const tag = await TagService_1.default.createTag(req.body);
            res.status(201).json({
                status: 'success',
                data: tag,
                message: 'Tag created successfully'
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
     * /api/tags/{id}:
     *   put:
     *     summary: Update a tag
     *     tags: [Tags]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Tag ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               name:
     *                 type: string
     *               author_id:
     *                 type: integer
     *               author_type:
     *                 type: string
     *               description:
     *                 type: string
     *               status:
     *                 type: string
     *     responses:
     *       200:
     *         description: Updated tag
     *       400:
     *         description: Bad request
     *       404:
     *         description: Tag not found
     *       500:
     *         description: Server error
     */
    async updateTag(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid tag ID'
                });
                return;
            }
            const tag = await TagService_1.default.updateTag(id, req.body);
            if (!tag) {
                res.status(404).json({
                    status: 'error',
                    message: 'Tag not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: tag,
                message: 'Tag updated successfully'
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
     * /api/tags/{id}:
     *   delete:
     *     summary: Delete a tag
     *     tags: [Tags]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Tag ID
     *     responses:
     *       200:
     *         description: Tag deleted
     *       400:
     *         description: Bad request
     *       404:
     *         description: Tag not found
     *       500:
     *         description: Server error
     */
    async deleteTag(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid tag ID'
                });
                return;
            }
            const success = await TagService_1.default.deleteTag(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Tag not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Tag deleted successfully'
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
     * /api/tags/search:
     *   get:
     *     summary: Search tags by name or description
     *     tags: [Tags]
     *     parameters:
     *       - in: query
     *         name: q
     *         required: true
     *         schema:
     *           type: string
     *         description: Search query
     *     responses:
     *       200:
     *         description: A list of matching tags
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async searchTags(req, res) {
        try {
            const query = req.query.q;
            if (!query) {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            const tags = await TagService_1.default.searchTags(query);
            res.status(200).json({
                status: 'success',
                data: tags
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
     * /api/tags/{id}/posts:
     *   get:
     *     summary: Get tag with associated posts
     *     tags: [Tags]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Tag ID
     *     responses:
     *       200:
     *         description: Tag with posts
     *       404:
     *         description: Tag not found
     *       500:
     *         description: Server error
     */
    async getTagWithPosts(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid tag ID'
                });
                return;
            }
            const tag = await TagService_1.default.getTagWithPosts(id);
            if (!tag) {
                res.status(404).json({
                    status: 'error',
                    message: 'Tag not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: tag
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
exports.default = new TagController();
