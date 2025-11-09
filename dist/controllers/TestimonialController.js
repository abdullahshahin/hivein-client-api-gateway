"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const TestimonialService_1 = __importDefault(require("../services/TestimonialService"));
class TestimonialController {
    /**
     * @swagger
     * /api/testimonials:
     *   get:
     *     summary: Get all testimonials
     *     tags: [Testimonials]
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
     *         description: A list of testimonials
     *       500:
     *         description: Server error
     */
    async getAllTestimonials(req, res) {
        try {
            const { page, limit, status } = req.query;
            const filter = {};
            if (status)
                filter.status = status;
            const testimonials = await TestimonialService_1.default.getAllTestimonials({
                page: page ? parseInt(page) : undefined,
                limit: limit ? parseInt(limit) : undefined,
                filter
            });
            res.status(200).json({
                status: 'success',
                data: testimonials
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
     * /api/testimonials/{id}:
     *   get:
     *     summary: Get testimonial by ID
     *     tags: [Testimonials]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Testimonial ID
     *     responses:
     *       200:
     *         description: Testimonial details
     *       404:
     *         description: Testimonial not found
     *       500:
     *         description: Server error
     */
    async getTestimonialById(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid testimonial ID'
                });
                return;
            }
            const testimonial = await TestimonialService_1.default.getTestimonialById(id);
            if (!testimonial) {
                res.status(404).json({
                    status: 'error',
                    message: 'Testimonial not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: testimonial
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
     * /api/testimonials/published:
     *   get:
     *     summary: Get published testimonials
     *     tags: [Testimonials]
     *     responses:
     *       200:
     *         description: A list of published testimonials
     *       500:
     *         description: Server error
     */
    async getPublishedTestimonials(req, res) {
        try {
            const testimonials = await TestimonialService_1.default.getPublishedTestimonials();
            res.status(200).json({
                status: 'success',
                data: testimonials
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
     * /api/testimonials:
     *   post:
     *     summary: Create a new testimonial
     *     tags: [Testimonials]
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
     *               content:
     *                 type: string
     *                 required: true
     *               image:
     *                 type: string
     *               company:
     *                 type: string
     *               status:
     *                 type: string
     *     responses:
     *       201:
     *         description: Created testimonial
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async createTestimonial(req, res) {
        try {
            const testimonial = await TestimonialService_1.default.createTestimonial(req.body);
            res.status(201).json({
                status: 'success',
                data: testimonial,
                message: 'Testimonial created successfully'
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
     * /api/testimonials/{id}:
     *   put:
     *     summary: Update a testimonial
     *     tags: [Testimonials]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Testimonial ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             properties:
     *               name:
     *                 type: string
     *               content:
     *                 type: string
     *               image:
     *                 type: string
     *               company:
     *                 type: string
     *               status:
     *                 type: string
     *     responses:
     *       200:
     *         description: Updated testimonial
     *       400:
     *         description: Bad request
     *       404:
     *         description: Testimonial not found
     *       500:
     *         description: Server error
     */
    async updateTestimonial(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid testimonial ID'
                });
                return;
            }
            const testimonial = await TestimonialService_1.default.updateTestimonial(id, req.body);
            if (!testimonial) {
                res.status(404).json({
                    status: 'error',
                    message: 'Testimonial not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                data: testimonial,
                message: 'Testimonial updated successfully'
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
     * /api/testimonials/{id}:
     *   delete:
     *     summary: Delete a testimonial
     *     tags: [Testimonials]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *         description: Testimonial ID
     *     responses:
     *       200:
     *         description: Testimonial deleted
     *       400:
     *         description: Bad request
     *       404:
     *         description: Testimonial not found
     *       500:
     *         description: Server error
     */
    async deleteTestimonial(req, res) {
        try {
            const id = parseInt(req.params.id || '0');
            if (isNaN(id) || id <= 0) {
                res.status(400).json({
                    status: 'error',
                    message: 'Invalid testimonial ID'
                });
                return;
            }
            const success = await TestimonialService_1.default.deleteTestimonial(id);
            if (!success) {
                res.status(404).json({
                    status: 'error',
                    message: 'Testimonial not found'
                });
                return;
            }
            res.status(200).json({
                status: 'success',
                message: 'Testimonial deleted successfully'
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
     * /api/testimonials/search:
     *   get:
     *     summary: Search testimonials by name, content, or company
     *     tags: [Testimonials]
     *     parameters:
     *       - in: query
     *         name: q
     *         required: true
     *         schema:
     *           type: string
     *         description: Search query
     *     responses:
     *       200:
     *         description: A list of matching testimonials
     *       400:
     *         description: Bad request
     *       500:
     *         description: Server error
     */
    async searchTestimonials(req, res) {
        try {
            const query = req.query.q;
            if (!query) {
                res.status(400).json({
                    status: 'error',
                    message: 'Search query is required'
                });
                return;
            }
            const testimonials = await TestimonialService_1.default.searchTestimonials(query);
            res.status(200).json({
                status: 'success',
                data: testimonials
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
exports.default = new TestimonialController();
