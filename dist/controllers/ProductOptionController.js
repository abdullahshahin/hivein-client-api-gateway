"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ProductOptionService_1 = __importDefault(require("../services/ProductOptionService"));
class ProductOptionController {
    /**
     * @swagger
     * /api/product-options:
     *   get:
     *     summary: Get all product options
     *     tags: [ProductOptions]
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
     *         name: product_id
     *         schema:
     *           type: integer
     *         description: Filter by product ID
     *     responses:
     *       200:
     *         description: A list of product options
     *       500:
     *         description: Server error
     */
    async getAllOptions(req, res) {
        try {
            const { page, limit, product_id } = req.query;
            const filter = {};
            if (product_id) {
                filter.product_id = parseInt(product_id);
            }
            const options = await ProductOptionService_1.default.getAllOptions({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: options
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
     * /api/product-options/product/{productId}:
     *   get:
     *     summary: Get options by product ID
     *     tags: [ProductOptions]
     *     parameters:
     *       - in: path
     *         name: productId
     *         required: true
     *         schema:
     *           type: integer
     *         description: Product ID
     *     responses:
     *       200:
     *         description: Options for the product
     *       400:
     *         description: Invalid product ID
     *       500:
     *         description: Server error
     */
    async getOptionsByProduct(req, res) {
        try {
            const productId = parseInt(req.params.productId || '0');
            if (isNaN(productId) || productId <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid product ID'
                });
                return;
            }
            const options = await ProductOptionService_1.default.getOptionsByProduct(productId);
            res.status(200).json({
                status: 'success',
                data: options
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
     * /api/product-options/{id}:
     *   get:
     *     summary: Get product option by ID
     *     tags: [ProductOptions]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Option ID
     *     responses:
     *       200:
     *         description: Option details
     *       404:
     *         description: Option not found
     *       500:
     *         description: Server error
     */
    async getOptionById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid option ID'
                });
                return;
            }
            const option = await ProductOptionService_1.default.getOptionById(id);
            if (!option) {
                res.status(404).json({
                    status: 'error',
                    message: 'Option not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: option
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
     * /api/product-options:
     *   post:
     *     summary: Create a new product option
     *     tags: [ProductOptions]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ProductOption'
     *     responses:
     *       201:
     *         description: Created option
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async createOption(req, res) {
        try {
            const optionData = req.body;
            if (!optionData.name || !optionData.product_id) {
                res.status(400).json({
                    status: 'error',
                    message: 'Option name and product ID are required'
                });
                return;
            }
            const option = await ProductOptionService_1.default.createOption(optionData);
            res.status(201).json({
                status: 'success',
                data: option,
                message: 'Option created successfully'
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
     * /api/product-options/{id}:
     *   put:
     *     summary: Update a product option
     *     tags: [ProductOptions]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Option ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ProductOption'
     *     responses:
     *       200:
     *         description: Updated option
     *       400:
     *         description: Bad request
     *       404:
     *         description: Option not found
     *       500:
     *         description: Server error
     */
    async updateOption(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const optionData = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid option ID'
                });
                return;
            }
            const option = await ProductOptionService_1.default.updateOption(id, optionData);
            if (!option) {
                res.status(404).json({
                    status: 'error',
                    message: 'Option not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: option,
                message: 'Option updated successfully'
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
     * /api/product-options/{id}:
     *   delete:
     *     summary: Delete a product option
     *     tags: [ProductOptions]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Option ID
     *     responses:
     *       200:
     *         description: Option deleted
     *       400:
     *         description: Bad request
     *       404:
     *         description: Option not found
     *       500:
     *         description: Server error
     */
    async deleteOption(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid option ID'
                });
                return;
            }
            const success = await ProductOptionService_1.default.deleteOption(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Option not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Option deleted successfully'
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
     * /api/product-option-values/{id}:
     *   get:
     *     summary: Get product option value by ID
     *     tags: [ProductOptions]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Option value ID
     *     responses:
     *       200:
     *         description: Option value details
     *       404:
     *         description: Option value not found
     *       500:
     *         description: Server error
     */
    async getOptionValueById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid option value ID'
                });
                return;
            }
            const optionValue = await ProductOptionService_1.default.getOptionValueById(id);
            if (!optionValue) {
                res.status(404).json({
                    status: 'error',
                    message: 'Option value not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: optionValue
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
     * /api/product-option-values:
     *   post:
     *     summary: Create a new product option value
     *     tags: [ProductOptions]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ProductOptionValue'
     *     responses:
     *       201:
     *         description: Created option value
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async createOptionValue(req, res) {
        try {
            const optionValueData = req.body;
            if (!optionValueData.option_id) {
                res.status(400).json({
                    status: 'error',
                    message: 'Option ID is required'
                });
                return;
            }
            const optionValue = await ProductOptionService_1.default.createOptionValue(optionValueData);
            res.status(201).json({
                status: 'success',
                data: optionValue,
                message: 'Option value created successfully'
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
     * /api/product-option-values/{id}:
     *   put:
     *     summary: Update a product option value
     *     tags: [ProductOptions]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Option value ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ProductOptionValue'
     *     responses:
     *       200:
     *         description: Updated option value
     *       400:
     *         description: Bad request
     *       404:
     *         description: Option value not found
     *       500:
     *         description: Server error
     */
    async updateOptionValue(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const optionValueData = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid option value ID'
                });
                return;
            }
            const optionValue = await ProductOptionService_1.default.updateOptionValue(id, optionValueData);
            if (!optionValue) {
                res.status(404).json({
                    status: 'error',
                    message: 'Option value not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: optionValue,
                message: 'Option value updated successfully'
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
     * /api/product-option-values/{id}:
     *   delete:
     *     summary: Delete a product option value
     *     tags: [ProductOptions]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Option value ID
     *     responses:
     *       200:
     *         description: Option value deleted
     *       400:
     *         description: Bad request
     *       404:
     *         description: Option value not found
     *       500:
     *         description: Server error
     */
    async deleteOptionValue(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid option value ID'
                });
                return;
            }
            const success = await ProductOptionService_1.default.deleteOptionValue(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Option value not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Option value deleted successfully'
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
exports.default = new ProductOptionController();
