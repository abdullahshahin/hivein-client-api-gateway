"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ProductCategoryService_1 = __importDefault(require("../services/ProductCategoryService"));
class ProductCategoryController {
    /**
     * @swagger
     * /api/product-categories:
     *   get:
     *     summary: Get all product categories
     *     tags: [ProductCategories]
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
     *         description: A list of product categories
     *       500:
     *         description: Server error
     */
    async getAllCategories(req, res) {
        try {
            const { page, limit, status, is_featured } = req.query;
            const filter = {};
            if (status) {
                filter.status = status;
            }
            if (is_featured !== undefined) {
                filter.is_featured = parseInt(is_featured);
            }
            const categories = await ProductCategoryService_1.default.getAllCategories({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: categories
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
     * /api/product-categories/hierarchy:
     *   get:
     *     summary: Get product category hierarchy
     *     tags: [ProductCategories]
     *     responses:
     *       200:
     *         description: Category hierarchy tree
     *       500:
     *         description: Server error
     */
    async getCategoryHierarchy(req, res) {
        try {
            const hierarchy = await ProductCategoryService_1.default.getCategoryHierarchy();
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
     * /api/product-categories/{id}:
     *   get:
     *     summary: Get product category by ID
     *     tags: [ProductCategories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Category ID
     *     responses:
     *       200:
     *         description: Category details
     *       404:
     *         description: Category not found
     *       500:
     *         description: Server error
     */
    async getCategoryById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid category ID'
                });
                return;
            }
            const category = await ProductCategoryService_1.default.getCategoryById(id);
            if (!category) {
                res.status(404).json({
                    status: 'error',
                    message: 'Category not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: category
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
     * /api/product-categories/{id}/products:
     *   get:
     *     summary: Get category with its products
     *     tags: [ProductCategories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Category ID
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
     *         description: Category with products
     *       404:
     *         description: Category not found
     *       500:
     *         description: Server error
     */
    async getCategoryWithProducts(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const { page, limit } = req.query;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid category ID'
                });
                return;
            }
            const category = await ProductCategoryService_1.default.getCategoryWithProducts(id, {
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined
            });
            if (!category) {
                res.status(404).json({
                    status: 'error',
                    message: 'Category not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: category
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
     * /api/product-categories/featured:
     *   get:
     *     summary: Get featured product categories
     *     tags: [ProductCategories]
     *     responses:
     *       200:
     *         description: A list of featured categories
     *       500:
     *         description: Server error
     */
    async getFeaturedCategories(req, res) {
        try {
            const categories = await ProductCategoryService_1.default.getFeaturedCategories();
            res.status(200).json({
                status: 'success',
                data: categories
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
     * /api/product-categories/root:
     *   get:
     *     summary: Get root product categories
     *     tags: [ProductCategories]
     *     responses:
     *       200:
     *         description: A list of root categories
     *       500:
     *         description: Server error
     */
    async getRootCategories(req, res) {
        try {
            const categories = await ProductCategoryService_1.default.getRootCategories();
            res.status(200).json({
                status: 'success',
                data: categories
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
     * /api/product-categories/{id}/children:
     *   get:
     *     summary: Get children of a category
     *     tags: [ProductCategories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Parent category ID
     *     responses:
     *       200:
     *         description: A list of child categories
     *       400:
     *         description: Invalid category ID
     *       500:
     *         description: Server error
     */
    async getCategoryChildren(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid category ID'
                });
                return;
            }
            const categories = await ProductCategoryService_1.default.getCategoryChildren(id);
            res.status(200).json({
                status: 'success',
                data: categories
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
     * /api/product-categories:
     *   post:
     *     summary: Create a new product category
     *     tags: [ProductCategories]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ProductCategory'
     *     responses:
     *       201:
     *         description: Created category
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async createCategory(req, res) {
        try {
            const categoryData = req.body;
            if (!categoryData.name) {
                res.status(400).json({
                    status: 'error',
                    message: 'Category name is required'
                });
                return;
            }
            const category = await ProductCategoryService_1.default.createCategory(categoryData);
            res.status(201).json({
                status: 'success',
                data: category,
                message: 'Category created successfully'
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
     * /api/product-categories/{id}:
     *   put:
     *     summary: Update a product category
     *     tags: [ProductCategories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Category ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/ProductCategory'
     *     responses:
     *       200:
     *         description: Updated category
     *       400:
     *         description: Bad request
     *       404:
     *         description: Category not found
     *       500:
     *         description: Server error
     */
    async updateCategory(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const categoryData = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid category ID'
                });
                return;
            }
            const category = await ProductCategoryService_1.default.updateCategory(id, categoryData);
            if (!category) {
                res.status(404).json({
                    status: 'error',
                    message: 'Category not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: category,
                message: 'Category updated successfully'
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
     * /api/product-categories/{id}:
     *   delete:
     *     summary: Delete a product category
     *     tags: [ProductCategories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Category ID
     *     responses:
     *       200:
     *         description: Category deleted
     *       400:
     *         description: Bad request
     *       404:
     *         description: Category not found
     *       500:
     *         description: Server error
     */
    async deleteCategory(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid category ID'
                });
                return;
            }
            const success = await ProductCategoryService_1.default.deleteCategory(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Category not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Category deleted successfully'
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
     * /api/product-categories/search:
     *   get:
     *     summary: Search product categories by name or description
     *     tags: [ProductCategories]
     *     parameters:
     *       - in: query
     *         name: q
     *         required: true
     *         schema:
     *           type: string
     *         description: Search query
     *     responses:
     *       200:
     *         description: A list of matching categories
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async searchCategories(req, res) {
        try {
            const query = req.query.q;
            if (!query) {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            const categories = await ProductCategoryService_1.default.searchCategories(query);
            res.status(200).json({
                status: 'success',
                data: categories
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
     * /api/product-categories/positions:
     *   put:
     *     summary: Update category positions
     *     tags: [ProductCategories]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               positions:
     *                 type: array
     *                 items:
     *                   type: object
     *                   properties:
     *                     id:
     *                       type: integer
     *                     order:
     *                       type: integer
     *     responses:
     *       200:
     *         description: Positions updated
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async updateCategoryPositions(req, res) {
        try {
            const { positions } = req.body;
            if (!Array.isArray(positions)) {
                res.status(400).json({
                    status: 'error',
                    message: 'Positions must be an array'
                });
                return;
            }
            const success = await ProductCategoryService_1.default.updateCategoryPositions(positions);
            if (!success) {
                res.status(500).json({
                    status: 'error',
                    message: 'Failed to update positions'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Category positions updated successfully'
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
exports.default = new ProductCategoryController();
