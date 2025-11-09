"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ProductLabelService_1 = __importDefault(require("../services/ProductLabelService"));
class ProductLabelController {
    /**
     * @swagger
     * /api/product-labels:
     *   get:
     *     summary: Get all product labels
     *     tags: [ProductLabels]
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
     *         description: A list of product labels
     *       500:
     *         description: Server error
     */
    async getAllLabels(req, res) {
        try {
            const { page, limit, status } = req.query;
            const filter = {};
            if (status) {
                filter.status = status;
            }
            const labels = await ProductLabelService_1.default.getAllLabels({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: labels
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
     * /api/product-labels/{id}:
     *   get:
     *     summary: Get product label by ID
     *     tags: [ProductLabels]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Label ID
     *     responses:
     *       200:
     *         description: Label details
     *       404:
     *         description: Label not found
     *       500:
     *         description: Server error
     */
    async getLabelById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid label ID'
                });
                return;
            }
            const label = await ProductLabelService_1.default.getLabelById(id);
            if (!label) {
                res.status(404).json({
                    status: 'error',
                    message: 'Label not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: label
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
     * /api/product-labels/{id}/products:
     *   get:
     *     summary: Get label with its products
     *     tags: [ProductLabels]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Label ID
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
     *         description: Label with products
     *       404:
     *         description: Label not found
     *       500:
     *         description: Server error
     */
    async getLabelWithProducts(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const { page, limit } = req.query;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid label ID'
                });
                return;
            }
            const label = await ProductLabelService_1.default.getLabelWithProducts(id, {
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined
            });
            if (!label) {
                res.status(404).json({
                    status: 'error',
                    message: 'Label not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: label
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
     * /api/product-labels:
     *   post:
     *     summary: Create a new product label
     *     tags: [ProductLabels]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ProductLabel'
     *     responses:
     *       201:
     *         description: Created label
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async createLabel(req, res) {
        try {
            const labelData = req.body;
            if (!labelData.name) {
                res.status(400).json({
                    status: 'error',
                    message: 'Label name is required'
                });
                return;
            }
            const label = await ProductLabelService_1.default.createLabel(labelData);
            res.status(201).json({
                status: 'success',
                data: label,
                message: 'Label created successfully'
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
     * /api/product-labels/{id}:
     *   put:
     *     summary: Update a product label
     *     tags: [ProductLabels]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Label ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ProductLabel'
     *     responses:
     *       200:
     *         description: Updated label
     *       400:
     *         description: Bad request
     *       404:
     *         description: Label not found
     *       500:
     *         description: Server error
     */
    async updateLabel(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const labelData = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid label ID'
                });
                return;
            }
            const label = await ProductLabelService_1.default.updateLabel(id, labelData);
            if (!label) {
                res.status(404).json({
                    status: 'error',
                    message: 'Label not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: label,
                message: 'Label updated successfully'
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
     * /api/product-labels/{id}:
     *   delete:
     *     summary: Delete a product label
     *     tags: [ProductLabels]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Label ID
     *     responses:
     *       200:
     *         description: Label deleted
     *       400:
     *         description: Bad request
     *       404:
     *         description: Label not found
     *       500:
     *         description: Server error
     */
    async deleteLabel(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid label ID'
                });
                return;
            }
            const success = await ProductLabelService_1.default.deleteLabel(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Label not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Label deleted successfully'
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
     * /api/product-labels/search:
     *   get:
     *     summary: Search product labels by name
     *     tags: [ProductLabels]
     *     parameters:
     *       - in: query
     *         name: q
     *         required: true
     *         schema:
     *           type: string
     *         description: Search query
     *     responses:
     *       200:
     *         description: A list of matching labels
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async searchLabels(req, res) {
        try {
            const query = req.query.q;
            if (!query) {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            const labels = await ProductLabelService_1.default.searchLabels(query);
            res.status(200).json({
                status: 'success',
                data: labels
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
     * /api/product-labels/{id}/products:
     *   put:
     *     summary: Update label products
     *     tags: [ProductLabels]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Label ID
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
     *         description: Label not found
     *       500:
     *         description: Server error
     */
    async updateLabelProducts(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const { product_ids } = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid label ID'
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
            const success = await ProductLabelService_1.default.updateLabelProducts(id, product_ids);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Label not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Label products updated successfully'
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
exports.default = new ProductLabelController();
