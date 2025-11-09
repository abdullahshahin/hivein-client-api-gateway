"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ProductTagService_1 = __importDefault(require("../services/ProductTagService"));
class ProductTagController {
    /**
     * @swagger
     * /api/product-tags:
     *   get:
     *     summary: Get all product tags
     *     tags: [ProductTags]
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
     *         description: A list of product tags
     *       500:
     *         description: Server error
     */
    async getAllTags(req, res) {
        try {
            const { page, limit, status } = req.query;
            const filter = {};
            if (status) {
                filter.status = status;
            }
            const tags = await ProductTagService_1.default.getAllTags({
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
     * /api/product-tags/{id}:
     *   get:
     *     summary: Get product tag by ID
     *     tags: [ProductTags]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Tag ID
     *     responses:
     *       200:
     *         description: Tag details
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
            const tag = await ProductTagService_1.default.getTagById(id);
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
     * /api/product-tags/{id}/products:
     *   get:
     *     summary: Get tag with its products
     *     tags: [ProductTags]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Tag ID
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
     *         description: Tag with products
     *       404:
     *         description: Tag not found
     *       500:
     *         description: Server error
     */
    async getTagWithProducts(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const { page, limit } = req.query;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid tag ID'
                });
                return;
            }
            const tag = await ProductTagService_1.default.getTagWithProducts(id, {
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined
            });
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
     * /api/product-tags:
     *   post:
     *     summary: Create a new product tag
     *     tags: [ProductTags]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ProductTag'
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
            const tagData = req.body;
            if (!tagData.name) {
                res.status(400).json({
                    status: 'error',
                    message: 'Tag name is required'
                });
                return;
            }
            const tag = await ProductTagService_1.default.createTag(tagData);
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
     * /api/product-tags/{id}:
     *   put:
     *     summary: Update a product tag
     *     tags: [ProductTags]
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
     *             $ref: '#/components/schemas/ProductTag'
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
            const tagData = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid tag ID'
                });
                return;
            }
            const tag = await ProductTagService_1.default.updateTag(id, tagData);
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
     * /api/product-tags/{id}:
     *   delete:
     *     summary: Delete a product tag
     *     tags: [ProductTags]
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
            const success = await ProductTagService_1.default.deleteTag(id);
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
     * /api/product-tags/search:
     *   get:
     *     summary: Search product tags by name or description
     *     tags: [ProductTags]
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
            const tags = await ProductTagService_1.default.searchTags(query);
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
     * /api/product-tags/{id}/products:
     *   put:
     *     summary: Update tag products
     *     tags: [ProductTags]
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
     *               product_ids:
     *                 type: array
     *                 items:
     *                   type: integer
     *     responses:
     *       200:
     *         description: Products updated
     *       400:
     *         description: Bad request
     *       404:
     *         description: Tag not found
     *       500:
     *         description: Server error
     */
    async updateTagProducts(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const { product_ids } = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid tag ID'
                });
                return;
            }
            if (!Array.isArray(product_ids)) {
                res.status(400).json({
                    status: 'error',
                    message: 'product_ids must be an array'
                });
                return;
            }
            const success = await ProductTagService_1.default.updateTagProducts(id, product_ids);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Tag not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Tag products updated successfully'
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
exports.default = new ProductTagController();
