"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ProductCollectionService_1 = __importDefault(require("../services/ProductCollectionService"));
class ProductCollectionController {
    /**
     * @swagger
     * /api/product-collections:
     *   get:
     *     summary: Get all product collections
     *     tags: [ProductCollections]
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
     *         name: is_featured
     *         schema:
     *           type: integer
     *         description: Filter by featured status (0 or 1)
     *     responses:
     *       200:
     *         description: A list of product collections
     *       500:
     *         description: Server error
     */
    async getAllCollections(req, res) {
        try {
            const { page, limit, status, is_featured } = req.query;
            const filter = {};
            if (status) {
                filter.status = status;
            }
            if (is_featured !== undefined) {
                filter.is_featured = parseInt(is_featured);
            }
            const collections = await ProductCollectionService_1.default.getAllCollections({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: collections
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
     * /api/product-collections/{id}:
     *   get:
     *     summary: Get product collection by ID
     *     tags: [ProductCollections]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Collection ID
     *     responses:
     *       200:
     *         description: Collection details
     *       404:
     *         description: Collection not found
     *       500:
     *         description: Server error
     */
    async getCollectionById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid collection ID'
                });
                return;
            }
            const collection = await ProductCollectionService_1.default.getCollectionById(id);
            if (!collection) {
                res.status(404).json({
                    status: 'error',
                    message: 'Collection not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: collection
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
     * /api/product-collections/slug/{slug}:
     *   get:
     *     summary: Get product collection by slug
     *     tags: [ProductCollections]
     *     parameters:
     *       - in: path
     *         name: slug
     *         required: true
     *         schema:
     *           type: string
     *         description: Collection slug
     *     responses:
     *       200:
     *         description: Collection details
     *       404:
     *         description: Collection not found
     *       500:
     *         description: Server error
     */
    async getCollectionBySlug(req, res) {
        try {
            const slug = req.params.slug;
            if (!slug) {
                res.status(400).json({
                    status: 'error',
                    message: 'Collection slug is required'
                });
                return;
            }
            const collection = await ProductCollectionService_1.default.getCollectionBySlug(slug);
            if (!collection) {
                res.status(404).json({
                    status: 'error',
                    message: 'Collection not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: collection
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
     * /api/product-collections/{id}/products:
     *   get:
     *     summary: Get collection with its products
     *     tags: [ProductCollections]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Collection ID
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
     *         description: Collection with products
     *       404:
     *         description: Collection not found
     *       500:
     *         description: Server error
     */
    async getCollectionWithProducts(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const { page, limit } = req.query;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid collection ID'
                });
                return;
            }
            const collection = await ProductCollectionService_1.default.getCollectionWithProducts(id, {
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined
            });
            if (!collection) {
                res.status(404).json({
                    status: 'error',
                    message: 'Collection not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: collection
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
     * /api/product-collections/featured:
     *   get:
     *     summary: Get featured product collections
     *     tags: [ProductCollections]
     *     responses:
     *       200:
     *         description: A list of featured collections
     *       500:
     *         description: Server error
     */
    async getFeaturedCollections(req, res) {
        try {
            const collections = await ProductCollectionService_1.default.getFeaturedCollections();
            res.status(200).json({
                status: 'success',
                data: collections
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
     * /api/product-collections:
     *   post:
     *     summary: Create a new product collection
     *     tags: [ProductCollections]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ProductCollection'
     *     responses:
     *       201:
     *         description: Created collection
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async createCollection(req, res) {
        try {
            const collectionData = req.body;
            if (!collectionData.name) {
                res.status(400).json({
                    status: 'error',
                    message: 'Collection name is required'
                });
                return;
            }
            const collection = await ProductCollectionService_1.default.createCollection(collectionData);
            res.status(201).json({
                status: 'success',
                data: collection,
                message: 'Collection created successfully'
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
     * /api/product-collections/{id}:
     *   put:
     *     summary: Update a product collection
     *     tags: [ProductCollections]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Collection ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ProductCollection'
     *     responses:
     *       200:
     *         description: Updated collection
     *       400:
     *         description: Bad request
     *       404:
     *         description: Collection not found
     *       500:
     *         description: Server error
     */
    async updateCollection(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const collectionData = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid collection ID'
                });
                return;
            }
            const collection = await ProductCollectionService_1.default.updateCollection(id, collectionData);
            if (!collection) {
                res.status(404).json({
                    status: 'error',
                    message: 'Collection not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: collection,
                message: 'Collection updated successfully'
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
     * /api/product-collections/{id}:
     *   delete:
     *     summary: Delete a product collection
     *     tags: [ProductCollections]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Collection ID
     *     responses:
     *       200:
     *         description: Collection deleted
     *       400:
     *         description: Bad request
     *       404:
     *         description: Collection not found
     *       500:
     *         description: Server error
     */
    async deleteCollection(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid collection ID'
                });
                return;
            }
            const success = await ProductCollectionService_1.default.deleteCollection(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Collection not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Collection deleted successfully'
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
     * /api/product-collections/search:
     *   get:
     *     summary: Search product collections by name or description
     *     tags: [ProductCollections]
     *     parameters:
     *       - in: query
     *         name: q
     *         required: true
     *         schema:
     *           type: string
     *         description: Search query
     *     responses:
     *       200:
     *         description: A list of matching collections
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async searchCollections(req, res) {
        try {
            const query = req.query.q;
            if (!query) {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            const collections = await ProductCollectionService_1.default.searchCollections(query);
            res.status(200).json({
                status: 'success',
                data: collections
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
     * /api/product-collections/{id}/products:
     *   put:
     *     summary: Update collection products
     *     tags: [ProductCollections]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Collection ID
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
     *         description: Collection not found
     *       500:
     *         description: Server error
     */
    async updateCollectionProducts(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const { product_ids } = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid collection ID'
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
            const success = await ProductCollectionService_1.default.updateCollectionProducts(id, product_ids);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Collection not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Collection products updated successfully'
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
exports.default = new ProductCollectionController();
