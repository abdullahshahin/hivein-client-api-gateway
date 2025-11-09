"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const SlugService_1 = __importDefault(require("../services/SlugService"));
class SlugController {
    /**
     * @swagger
     * /api/slugs:
     *   get:
     *     summary: Get all slugs
     *     tags: [Slugs]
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
     *         name: prefix
     *         schema:
     *           type: string
     *         description: Filter by prefix
     *     responses:
     *       200:
     *         description: A list of slugs
     *       500:
     *         description: Server error
     */
    async getAllSlugs(req, res) {
        try {
            const { page, limit, prefix, reference_type } = req.query;
            const filter = { reference_type: "Botble\\Page\\Models\\Page" };
            if (prefix) {
                filter.prefix = prefix;
            }
            if (reference_type) {
                filter.reference_type = reference_type;
            }
            const slugs = await SlugService_1.default.getAllSlugs({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: slugs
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
     * /api/slugs/{id}:
     *   get:
     *     summary: Get slug by ID
     *     tags: [Slugs]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Slug ID
     *     responses:
     *       200:
     *         description: Slug details
     *       404:
     *         description: Slug not found
     *       500:
     *         description: Server error
     */
    async getSlugById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid slug ID'
                });
                return;
            }
            const slug = await SlugService_1.default.getSlugById(id);
            if (!slug) {
                res.status(404).json({
                    status: 'error',
                    message: 'Slug not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: slug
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
     * /api/slugs/key/{key}:
     *   get:
     *     summary: Get slug by key
     *     tags: [Slugs]
     *     parameters:
     *       - in: path
     *         name: key
     *         required: true
     *         schema:
     *           type: string
     *         description: Slug key
     *       - in: query
     *         name: prefix
     *         schema:
     *           type: string
     *         description: Slug prefix
     *     responses:
     *       200:
     *         description: Slug details
     *       404:
     *         description: Slug not found
     *       500:
     *         description: Server error
     */
    async getSlugByKey(req, res) {
        try {
            const key = req.params.key;
            const prefix = req.query.prefix || '';
            if (!key) {
                res.status(400).json({
                    status: 'error',
                    message: 'Slug key is required'
                });
                return;
            }
            const slug = await SlugService_1.default.getSlugByKey(key, prefix);
            if (!slug) {
                res.status(404).json({
                    status: 'error',
                    message: 'Slug not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: slug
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
     * /api/slugs/reference:
     *   get:
     *     summary: Get slug by reference
     *     tags: [Slugs]
     *     parameters:
     *       - in: query
     *         name: reference_id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Reference ID
     *       - in: query
     *         name: reference_type
     *         required: true
     *         schema:
     *           type: string
     *         description: Reference type
     *     responses:
     *       200:
     *         description: Slug details
     *       404:
     *         description: Slug not found
     *       500:
     *         description: Server error
     */
    async getSlugByReference(req, res) {
        try {
            const referenceId = parseInt(req.query.reference_id || '0');
            const referenceType = req.query.reference_type;
            if (isNaN(referenceId) || referenceId <= 0 || !referenceType) {
                res.status(400).json({
                    status: 'error',
                    message: 'Valid reference_id and reference_type are required'
                });
                return;
            }
            const slug = await SlugService_1.default.getSlugByReference(referenceId, referenceType);
            if (!slug) {
                res.status(404).json({
                    status: 'error',
                    message: 'Slug not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: slug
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
     * /api/slugs:
     *   post:
     *     summary: Create a new slug
     *     tags: [Slugs]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               key:
     *                 type: string
     *                 required: true
     *               reference_id:
     *                 type: integer
     *                 required: true
     *               reference_type:
     *                 type: string
     *                 required: true
     *               prefix:
     *                 type: string
     *                 default: ''
     *     responses:
     *       201:
     *         description: Created slug
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async createSlug(req, res) {
        try {
            const { key, reference_id, reference_type, prefix } = req.body;
            if (!key || !reference_id || !reference_type) {
                res.status(400).json({
                    status: 'error',
                    message: 'Key, reference_id, and reference_type are required'
                });
                return;
            }
            const slug = await SlugService_1.default.createSlug({
                key,
                reference_id,
                reference_type,
                prefix: prefix || ''
            });
            res.status(201).json({
                status: 'success',
                data: slug,
                message: 'Slug created successfully'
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
     * /api/slugs/{id}:
     *   put:
     *     summary: Update a slug
     *     tags: [Slugs]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Slug ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               key:
     *                 type: string
     *               reference_id:
     *                 type: integer
     *               reference_type:
     *                 type: string
     *               prefix:
     *                 type: string
     *     responses:
     *       200:
     *         description: Updated slug
     *       400:
     *         description: Bad request
     *       404:
     *         description: Slug not found
     *       500:
     *         description: Server error
     */
    async updateSlug(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const { key, reference_id, reference_type, prefix } = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid slug ID'
                });
                return;
            }
            const slug = await SlugService_1.default.updateSlug(id, {
                key,
                reference_id,
                reference_type,
                prefix
            });
            if (!slug) {
                res.status(404).json({
                    status: 'error',
                    message: 'Slug not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: slug,
                message: 'Slug updated successfully'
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
     * /api/slugs/{id}:
     *   delete:
     *     summary: Delete a slug
     *     tags: [Slugs]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Slug ID
     *     responses:
     *       200:
     *         description: Slug deleted
     *       400:
     *         description: Bad request
     *       404:
     *         description: Slug not found
     *       500:
     *         description: Server error
     */
    async deleteSlug(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid slug ID'
                });
                return;
            }
            const success = await SlugService_1.default.deleteSlug(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Slug not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Slug deleted successfully'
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
     * /api/slugs/reference:
     *   delete:
     *     summary: Delete slugs by reference
     *     tags: [Slugs]
     *     parameters:
     *       - in: query
     *         name: reference_id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Reference ID
     *       - in: query
     *         name: reference_type
     *         required: true
     *         schema:
     *           type: string
     *         description: Reference type
     *     responses:
     *       200:
     *         description: Slugs deleted
     *       400:
     *         description: Bad request
     *       404:
     *         description: No slugs found
     *       500:
     *         description: Server error
     */
    async deleteSlugsByReference(req, res) {
        try {
            const referenceId = parseInt(req.query.reference_id || '0');
            const referenceType = req.query.reference_type;
            if (isNaN(referenceId) || referenceId <= 0 || !referenceType) {
                res.status(400).json({
                    status: 'error',
                    message: 'Valid reference_id and reference_type are required'
                });
                return;
            }
            const success = await SlugService_1.default.deleteSlugsByReference(referenceId, referenceType);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'No slugs found for the given reference'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Slugs deleted successfully'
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
     * /api/slugs/search:
     *   get:
     *     summary: Search slugs by key or prefix
     *     tags: [Slugs]
     *     parameters:
     *       - in: query
     *         name: q
     *         required: true
     *         schema:
     *           type: string
     *         description: Search query
     *     responses:
     *       200:
     *         description: A list of matching slugs
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async searchSlugs(req, res) {
        try {
            const query = req.query.q;
            if (!query) {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            const slugs = await SlugService_1.default.searchSlugs(query);
            res.status(200).json({
                status: 'success',
                data: slugs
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
exports.default = new SlugController();
