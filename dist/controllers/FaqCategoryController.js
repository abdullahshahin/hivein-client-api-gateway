"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const FaqCategoryService_1 = __importDefault(require("../services/FaqCategoryService"));
class FaqCategoryController {
    /**
     * @swagger
     * /api/faq-categories:
     *   get:
     *     summary: Get all FAQ categories
     *     tags: [FaqCategories]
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
     *         description: A list of FAQ categories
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
     *                     $ref: '#/components/schemas/FaqCategory'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    async getAllCategories(req, res) {
        try {
            const { page, limit, status } = req.query;
            const filter = {};
            if (status)
                filter.status = status;
            const categories = await FaqCategoryService_1.default.getAllCategories({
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
     * /api/faq-categories/{id}:
     *   get:
     *     summary: Get FAQ category by ID
     *     tags: [FaqCategories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Category ID
     *     responses:
     *       200:
     *         description: FAQ category details
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/FaqCategory'
     *       400:
     *         description: Invalid category ID
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Category not found
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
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
            const category = await FaqCategoryService_1.default.getCategoryById(id);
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
     * /api/faq-categories/{id}/faqs:
     *   get:
     *     summary: Get FAQ category with its FAQs
     *     tags: [FaqCategories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Category ID
     *     responses:
     *       200:
     *         description: FAQ category with FAQs
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   allOf:
     *                     - $ref: '#/components/schemas/FaqCategory'
     *                     - type: object
     *                       properties:
     *                         faqs:
     *                           type: array
     *                           items:
     *                             $ref: '#/components/schemas/Faq'
     *       400:
     *         description: Invalid category ID
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Category not found
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    async getCategoryWithFaqs(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid category ID'
                });
                return;
            }
            const category = await FaqCategoryService_1.default.getCategoryWithFaqs(id);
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
     * /api/faq-categories:
     *   post:
     *     summary: Create a new FAQ category
     *     tags: [FaqCategories]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - name
     *             properties:
     *               name:
     *                 type: string
     *                 maxLength: 120
     *                 description: Category name
     *                 example: "General Questions"
     *               order:
     *                 type: integer
     *                 minimum: 0
     *                 description: Display order
     *                 example: 1
     *               status:
     *                 type: string
     *                 maxLength: 60
     *                 description: Category status
     *                 enum: [published, draft]
     *                 example: "published"
     *               description:
     *                 type: string
     *                 maxLength: 300
     *                 description: Category description
     *                 example: "Common questions about our services"
     *     responses:
     *       201:
     *         description: Created FAQ category
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/FaqCategory'
     *                 message:
     *                   type: string
     *                   example: FAQ category created successfully
     *       400:
     *         description: Bad request
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    async createCategory(req, res) {
        try {
            const { name, order, status, description } = req.body;
            if (!name) {
                res.status(400).json({
                    status: 'error',
                    message: 'Name is required'
                });
                return;
            }
            const category = await FaqCategoryService_1.default.createCategory({
                name,
                order: order || 0,
                status: status || 'published',
                description: description || null
            });
            res.status(201).json({
                status: 'success',
                data: category,
                message: 'FAQ category created successfully'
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
     * /api/faq-categories/{id}:
     *   put:
     *     summary: Update a FAQ category
     *     tags: [FaqCategories]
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
     *                 maxLength: 120
     *                 description: Category name
     *                 example: "Updated General Questions"
     *               order:
     *                 type: integer
     *                 minimum: 0
     *                 description: Display order
     *                 example: 2
     *               status:
     *                 type: string
     *                 maxLength: 60
     *                 description: Category status
     *                 enum: [published, draft]
     *                 example: "published"
     *               description:
     *                 type: string
     *                 maxLength: 300
     *                 description: Category description
     *                 example: "Updated description for common questions about our services"
     *     responses:
     *       200:
     *         description: Updated FAQ category
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   $ref: '#/components/schemas/FaqCategory'
     *                 message:
     *                   type: string
     *                   example: FAQ category updated successfully
     *       400:
     *         description: Bad request
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Category not found
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     */
    async updateCategory(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            const updateData = req.body;
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid category ID'
                });
                return;
            }
            const category = await FaqCategoryService_1.default.updateCategory(id, updateData);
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
                message: 'FAQ category updated successfully'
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
     * /api/faq-categories/{id}:
     *   delete:
     *     summary: Delete a FAQ category and its FAQs
     *     tags: [FaqCategories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Category ID
     *     responses:
     *       200:
     *         description: FAQ category deleted
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 message:
     *                   type: string
     *                   example: FAQ category deleted successfully
     *       400:
     *         description: Bad request
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       404:
     *         description: Category not found
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
     *       500:
     *         description: Server error
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Error'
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
            const success = await FaqCategoryService_1.default.deleteCategory(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Category not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'FAQ category deleted successfully'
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
exports.default = new FaqCategoryController();
