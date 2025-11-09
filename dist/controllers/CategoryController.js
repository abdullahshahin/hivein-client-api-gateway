"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const CategoryService_1 = __importDefault(require("../services/CategoryService"));
class CategoryController {
    /**
     * @swagger
     * /api/categories:
     *   get:
     *     summary: Get all categories
     *     tags: [Categories]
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
     *         description: A list of categories
     *       500:
     *         description: Server error
     */
    async getAllCategories(req, res) {
        try {
            const { page, limit, status } = req.query;
            const filter = {};
            if (status) {
                filter.status = status;
            }
            const categories = await CategoryService_1.default.getAllCategories({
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
     * /api/categories/hierarchy:
     *   get:
     *     summary: Get category hierarchy
     *     tags: [Categories]
     *     parameters:
     *       - in: query
     *         name: status
     *         schema:
     *           type: string
     *         description: Filter by status
     *     responses:
     *       200:
     *         description: Category hierarchy
     *       500:
     *         description: Server error
     */
    async getCategoryHierarchy(req, res) {
        try {
            const { status } = req.query;
            const filter = {};
            if (status) {
                filter.status = status;
            }
            const categories = await CategoryService_1.default.getCategoryHierarchy({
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
     * /api/categories/{id}:
     *   get:
     *     summary: Get category by ID with children
     *     tags: [Categories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Category ID
     *     responses:
     *       200:
     *         description: Category with children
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
            const category = await CategoryService_1.default.getCategoryById(id);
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
     * /api/categories:
     *   post:
     *     summary: Create a new category
     *     tags: [Categories]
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
     *               parent_id:
     *                 type: integer
     *                 default: 0
     *               description:
     *                 type: string
     *               status:
     *                 type: string
     *                 default: 'published'
     *               author_id:
     *                 type: integer
     *               author_type:
     *                 type: string
     *               icon:
     *                 type: string
     *               order:
     *                 type: integer
     *                 default: 0
     *               is_featured:
     *                 type: integer
     *                 default: 0
     *               is_default:
     *                 type: integer
     *                 default: 0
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
            const { name, parent_id, description, status, author_id, author_type, icon, order, is_featured, is_default } = req.body;
            if (!name) {
                res.status(400).json({
                    status: 'error',
                    message: 'Category name is required'
                });
                return;
            }
            const category = await CategoryService_1.default.createCategory({
                name,
                parent_id: parent_id || 0,
                description: description || null,
                status: status || 'published',
                author_id: author_id || null,
                author_type: author_type || 'Botble\\ACL\\Models\\User',
                icon: icon || null,
                order: order || 0,
                is_featured: is_featured || 0,
                is_default: is_default || 0
            });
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
     * /api/categories/{id}:
     *   put:
     *     summary: Update a category
     *     tags: [Categories]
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
     *             type: object
     *             properties:
     *               name:
     *                 type: string
     *               parent_id:
     *                 type: integer
     *               description:
     *                 type: string
     *               status:
     *                 type: string
     *               author_id:
     *                 type: integer
     *               author_type:
     *                 type: string
     *               icon:
     *                 type: string
     *               order:
     *                 type: integer
     *               is_featured:
     *                 type: integer
     *               is_default:
     *                 type: integer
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
            const { name, parent_id, description, status, author_id, author_type, icon, order, is_featured, is_default } = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid category ID'
                });
                return;
            }
            const category = await CategoryService_1.default.updateCategory(id, {
                name,
                parent_id,
                description,
                status,
                author_id,
                author_type,
                icon,
                order,
                is_featured,
                is_default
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
     * /api/categories/{id}:
     *   delete:
     *     summary: Delete a category and its children
     *     tags: [Categories]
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
            const success = await CategoryService_1.default.deleteCategory(id);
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
     * /api/categories/search:
     *   get:
     *     summary: Search categories by name
     *     tags: [Categories]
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
            const categories = await CategoryService_1.default.searchCategories(query);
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
}
exports.default = new CategoryController();
