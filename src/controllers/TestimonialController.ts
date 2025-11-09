import { Request, Response } from 'express';
import TestimonialService from '../services/TestimonialService';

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
  async getAllTestimonials(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, status } = req.query;
      const filter: any = {};
      
      if (status) filter.status = status;
      
      const testimonials = await TestimonialService.getAllTestimonials({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        filter
      });
      
      res.status(200).json({
        status: 'success',
        data: testimonials
      });
    } catch (error: any) {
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
  async getTestimonialById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid testimonial ID'
        });
        return;
      }
      
      const testimonial = await TestimonialService.getTestimonialById(id);
      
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
    } catch (error: any) {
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
  async getPublishedTestimonials(req: Request, res: Response): Promise<void> {
    try {
      const testimonials = await TestimonialService.getPublishedTestimonials();
      
      res.status(200).json({
        status: 'success',
        data: testimonials
      });
    } catch (error: any) {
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
  async createTestimonial(req: Request, res: Response): Promise<void> {
    try {
      const testimonial = await TestimonialService.createTestimonial(req.body);
      
      res.status(201).json({
        status: 'success',
        data: testimonial,
        message: 'Testimonial created successfully'
      });
    } catch (error: any) {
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
  async updateTestimonial(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid testimonial ID'
        });
        return;
      }
      
      const testimonial = await TestimonialService.updateTestimonial(id, req.body);
      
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
    } catch (error: any) {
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
  async deleteTestimonial(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid testimonial ID'
        });
        return;
      }
      
      const success = await TestimonialService.deleteTestimonial(id);
      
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
    } catch (error: any) {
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
  async searchTestimonials(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        res.status(400).json({
          status: 'error',
          message: 'Search query is required'
        });
        return;
      }
      
      const testimonials = await TestimonialService.searchTestimonials(query);
      
      res.status(200).json({
        status: 'success',
        data: testimonials
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new TestimonialController();