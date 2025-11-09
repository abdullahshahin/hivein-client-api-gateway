"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ProductCrossSaleService_1 = __importDefault(require("../services/ProductCrossSaleService"));
class ProductCrossSaleController {
    /**
     * @swagger
     * /api/product-cross-sales:
     *   get:
     *     summary: Get all product cross-sale relations
     *     tags: [ProductCrossSales]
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
     *         name: from_product_id
     *         schema:
     *           type: integer
     *         description: Filter by from product ID
     *     responses:
     *       200:
     *         description: A list of cross-sale relations
     *       500:
     *         description: Server error
     */
    async getAllCrossSales(req, res) {
        try {
            const { page, limit, from_product_id } = req.query;
            const filter = {};
            if (from_product_id) {
                filter.from_product_id = parseInt(from_product_id);
            }
            const crossSales = await ProductCrossSaleService_1.default.getAllCrossSales({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: crossSales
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
     * /api/product-cross-sales/product/{productId}:
     *   get:
     *     summary: Get cross-sale relations for a specific product
     *     tags: [ProductCrossSales]
     *     parameters:
     *       - in: path
     *         name: productId
     *         required: true
     *         schema:
     *           type: integer
     *         description: Product ID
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
     *         description: Cross-sale relations for the product
     *       400:
     *         description: Invalid product ID
     *       500:
     *         description: Server error
     */
    async getCrossSalesByProduct(req, res) {
        try {
            const productId = parseInt(req.params.productId || '0');
            const { page, limit } = req.query;
            if (isNaN(productId) || productId <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid product ID'
                });
                return;
            }
            const crossSales = await ProductCrossSaleService_1.default.getCrossSalesByProduct(productId, {
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined
            });
            res.status(200).json({
                status: 'success',
                data: crossSales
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
     * /api/product-cross-sales:
     *   post:
     *     summary: Create a new cross-sale relation
     *     tags: [ProductCrossSales]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ProductCrossSaleRelation'
     *     responses:
     *       201:
     *         description: Created cross-sale relation
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async createCrossSale(req, res) {
        try {
            const crossSaleData = req.body;
            if (!crossSaleData.from_product_id || !crossSaleData.to_product_id) {
                res.status(400).json({
                    status: 'error',
                    message: 'Both from_product_id and to_product_id are required'
                });
                return;
            }
            const crossSale = await ProductCrossSaleService_1.default.createCrossSale(crossSaleData);
            res.status(201).json({
                status: 'success',
                data: crossSale,
                message: 'Cross-sale relation created successfully'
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
     * /api/product-cross-sales/{fromProductId}/{toProductId}:
     *   put:
     *     summary: Update a cross-sale relation
     *     tags: [ProductCrossSales]
     *     parameters:
     *       - in: path
     *         name: fromProductId
     *         required: true
     *         schema:
     *           type: integer
     *         description: From Product ID
     *       - in: path
     *         name: toProductId
     *         required: true
     *         schema:
     *           type: integer
     *         description: To Product ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ProductCrossSaleRelation'
     *     responses:
     *       200:
     *         description: Updated cross-sale relation
     *       400:
     *         description: Bad request
     *       404:
     *         description: Cross-sale relation not found
     *       500:
     *         description: Server error
     */
    async updateCrossSale(req, res) {
        try {
            const fromProductId = parseInt(req.params.fromProductId || '0');
            const toProductId = parseInt(req.params.toProductId || '0');
            const crossSaleData = req.body;
            if (isNaN(fromProductId) || fromProductId <= 0 || isNaN(toProductId) || toProductId <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid product IDs'
                });
                return;
            }
            const crossSale = await ProductCrossSaleService_1.default.updateCrossSale(fromProductId, toProductId, crossSaleData);
            if (!crossSale) {
                res.status(404).json({
                    status: 'error',
                    message: 'Cross-sale relation not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: crossSale,
                message: 'Cross-sale relation updated successfully'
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
     * /api/product-cross-sales/{fromProductId}/{toProductId}:
     *   delete:
     *     summary: Delete a cross-sale relation
     *     tags: [ProductCrossSales]
     *     parameters:
     *       - in: path
     *         name: fromProductId
     *         required: true
     *         schema:
     *           type: integer
     *         description: From Product ID
     *       - in: path
     *         name: toProductId
     *         required: true
     *         schema:
     *           type: integer
     *         description: To Product ID
     *     responses:
     *       200:
     *         description: Cross-sale relation deleted
     *       400:
     *         description: Bad request
     *       404:
     *         description: Cross-sale relation not found
     *       500:
     *         description: Server error
     */
    async deleteCrossSale(req, res) {
        try {
            const fromProductId = parseInt(req.params.fromProductId || '0');
            const toProductId = parseInt(req.params.toProductId || '0');
            if (isNaN(fromProductId) || fromProductId <= 0 || isNaN(toProductId) || toProductId <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid product IDs'
                });
                return;
            }
            const success = await ProductCrossSaleService_1.default.deleteCrossSale(fromProductId, toProductId);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Cross-sale relation not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Cross-sale relation deleted successfully'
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
     * /api/product-cross-sales/product/{productId}:
     *   put:
     *     summary: Bulk update cross-sale relations for a product
     *     tags: [ProductCrossSales]
     *     parameters:
     *       - in: path
     *         name: productId
     *         required: true
     *         schema:
     *           type: integer
     *         description: Product ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               relations:
     *                 type: array
     *                 items:
     *                   type: object
     *                   properties:
     *                     to_product_id:
     *                       type: integer
     *                     is_variant:
     *                       type: integer
     *                     price:
     *                       type: number
     *                     price_type:
     *                       type: string
     *                     apply_to_all_variations:
     *                       type: integer
     *     responses:
     *       200:
     *         description: Cross-sale relations updated
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async updateProductCrossSales(req, res) {
        try {
            const productId = parseInt(req.params.productId || '0');
            const { relations } = req.body;
            if (isNaN(productId) || productId <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid product ID'
                });
                return;
            }
            if (!Array.isArray(relations)) {
                res.status(400).json({
                    status: 'error',
                    message: 'relations must be an array'
                });
                return;
            }
            const success = await ProductCrossSaleService_1.default.updateProductCrossSales(productId, relations);
            if (!success) {
                res.status(500).json({
                    status: 'error',
                    message: 'Failed to update cross-sale relations'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Product cross-sale relations updated successfully'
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
exports.default = new ProductCrossSaleController();
