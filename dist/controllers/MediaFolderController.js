"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const MediaFolderService_1 = __importDefault(require("../services/MediaFolderService"));
class MediaFolderController {
    /**
     * @swagger
     * /api/media/folders:
     *   get:
     *     summary: Get all media folders
     *     tags: [MediaFolders]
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
     *         name: user_id
     *         schema:
     *           type: integer
     *         description: Filter by user ID
     *       - in: query
     *         name: parent_id
     *         schema:
     *           type: integer
     *         description: Filter by parent folder ID
     *     responses:
     *       200:
     *         description: A list of media folders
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
     *                     $ref: '#/components/schemas/MediaFolder'
     */
    async getAllFolders(req, res) {
        try {
            const { page, limit, user_id, parent_id } = req.query;
            const filter = {};
            if (user_id)
                filter.user_id = parseInt(user_id);
            if (parent_id !== undefined)
                filter.parent_id = parseInt(parent_id);
            const folders = await MediaFolderService_1.default.getAllFolders({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: folders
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
     * /api/media/folders/{id}:
     *   get:
     *     summary: Get media folder by ID
     *     tags: [MediaFolders]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Media folder ID
     *     responses:
     *       200:
     *         description: Media folder details
     *       404:
     *         description: Media folder not found
     */
    async getFolderById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid folder ID'
                });
                return;
            }
            const folder = await MediaFolderService_1.default.getFolderById(id);
            if (!folder) {
                res.status(404).json({
                    status: 'error',
                    message: 'Media folder not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: folder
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
     * /api/media/folders/{id}/files:
     *   get:
     *     summary: Get media folder with its files
     *     tags: [MediaFolders]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Media folder ID
     *     responses:
     *       200:
     *         description: Media folder with files
     *       404:
     *         description: Media folder not found
     */
    async getFolderWithFiles(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id < 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid folder ID'
                });
                return;
            }
            const folder = await MediaFolderService_1.default.getFolderWithFiles(id);
            if (!folder) {
                res.status(404).json({
                    status: 'error',
                    message: 'Media folder not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: folder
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
     * /api/media/folders/hierarchy:
     *   get:
     *     summary: Get folder hierarchy tree
     *     tags: [MediaFolders]
     *     responses:
     *       200:
     *         description: Hierarchical folder structure
     */
    async getFolderHierarchy(req, res) {
        try {
            const hierarchy = await MediaFolderService_1.default.getFolderHierarchy();
            res.status(200).json({
                status: 'success',
                data: hierarchy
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
     * /api/media/folders/user/{userId}:
     *   get:
     *     summary: Get media folders by user
     *     tags: [MediaFolders]
     *     parameters:
     *       - in: path
     *         name: userId
     *         required: true
     *         schema:
     *           type: integer
     *         description: User ID
     *     responses:
     *       200:
     *         description: List of media folders for the user
     */
    async getFoldersByUser(req, res) {
        try {
            const userId = parseInt(req.params.userId || '0');
            if (isNaN(userId) || userId <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid user ID'
                });
                return;
            }
            const folders = await MediaFolderService_1.default.getFoldersByUser(userId);
            res.status(200).json({
                status: 'success',
                data: folders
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
     * /api/media/folders/root:
     *   get:
     *     summary: Get root folders
     *     tags: [MediaFolders]
     *     parameters:
     *       - in: query
     *         name: user_id
     *         schema:
     *           type: integer
     *         description: Filter by user ID
     *     responses:
     *       200:
     *         description: List of root folders
     */
    async getRootFolders(req, res) {
        try {
            const { user_id } = req.query;
            const userId = user_id ? parseInt(user_id) : undefined;
            const folders = await MediaFolderService_1.default.getRootFolders(userId);
            res.status(200).json({
                status: 'success',
                data: folders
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
     * /api/media/folders:
     *   post:
     *     summary: Create a new media folder
     *     tags: [MediaFolders]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - user_id
     *             properties:
     *               user_id:
     *                 type: integer
     *                 example: 1
     *               name:
     *                 type: string
     *                 example: "Documents"
     *               color:
     *                 type: string
     *                 example: "#ff0000"
     *               slug:
     *                 type: string
     *                 example: "documents"
     *               parent_id:
     *                 type: integer
     *                 example: 0
     *     responses:
     *       201:
     *         description: Created media folder
     */
    async createFolder(req, res) {
        try {
            const { user_id, name, color, slug, parent_id } = req.body;
            if (!user_id) {
                res.status(400).json({
                    status: 'error',
                    message: 'User ID is required'
                });
                return;
            }
            const folder = await MediaFolderService_1.default.createFolder({
                user_id,
                name: name || null,
                color: color || null,
                slug: slug || null,
                parent_id: parent_id || 0
            });
            res.status(201).json({
                status: 'success',
                data: folder,
                message: 'Media folder created successfully'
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
     * /api/media/folders/{id}:
     *   put:
     *     summary: Update a media folder
     *     tags: [MediaFolders]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Media folder ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               name:
     *                 type: string
     *               color:
     *                 type: string
     *               slug:
     *                 type: string
     *               parent_id:
     *                 type: integer
     *     responses:
     *       200:
     *         description: Updated media folder
     *       404:
     *         description: Media folder not found
     */
    async updateFolder(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const updateData = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid folder ID'
                });
                return;
            }
            const folder = await MediaFolderService_1.default.updateFolder(id, updateData);
            if (!folder) {
                res.status(404).json({
                    status: 'error',
                    message: 'Media folder not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: folder,
                message: 'Media folder updated successfully'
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
     * /api/media/folders/{id}:
     *   delete:
     *     summary: Delete a media folder
     *     tags: [MediaFolders]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Media folder ID
     *     responses:
     *       200:
     *         description: Media folder deleted
     *       404:
     *         description: Media folder not found
     */
    async deleteFolder(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid folder ID'
                });
                return;
            }
            const success = await MediaFolderService_1.default.deleteFolder(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Media folder not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Media folder deleted successfully'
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
     * /api/media/folders/search:
     *   get:
     *     summary: Search media folders
     *     tags: [MediaFolders]
     *     parameters:
     *       - in: query
     *         name: q
     *         required: true
     *         schema:
     *           type: string
     *         description: Search query
     *     responses:
     *       200:
     *         description: A list of matching media folders
     */
    async searchFolders(req, res) {
        try {
            const query = req.query.q;
            if (!query) {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            const folders = await MediaFolderService_1.default.searchFolders(query);
            res.status(200).json({
                status: 'success',
                data: folders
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
exports.default = new MediaFolderController();
