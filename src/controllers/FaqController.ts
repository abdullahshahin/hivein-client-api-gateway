import { Request, Response } from 'express';
import FaqService from '../services/FaqService';

class FaqController {
  /**
   * @swagger
   * /api/faqs:
   *   get:
   *     summary: Get all FAQs
   *     tags: [Faqs]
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
   *         name: category_id
   *         schema:
   *           type: integer
   *         description: Filter by category ID
   *     responses:
   *       200:
   *         description: A list of FAQs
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
   *                     $ref: '#/components/schemas/Faq'
   *       500:
   *         description: Server error
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   */
  async getAllFaqs(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, status, category_id } = req.query;
      const filter: any = {};
      
      if (status) filter.status = status;
      if (category_id) filter.category_id = parseInt(category_id as string);
      
      const faqs = await FaqService.getAllFaqs({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        filter
      });
      
      res.status(200).json({
        status: 'success',
        data: faqs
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
   * /api/faqs/{id}:
   *   get:
   *     summary: Get FAQ by ID
   *     tags: [Faqs]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: FAQ ID
   *     responses:
   *       200:
   *         description: FAQ details
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 status:
   *                   type: string
   *                   example: success
   *                 data:
   *                   $ref: '#/components/schemas/Faq'
   *       400:
   *         description: Invalid FAQ ID
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   *       404:
   *         description: FAQ not found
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
  async getFaqById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid FAQ ID'
        });
        return;
      }
      
      const faq = await FaqService.getFaqById(id);
      
      if (!faq) {
        res.status(404).json({
          status: 'error',
          message: 'FAQ not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: faq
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
   * /api/faqs/category/{categoryId}:
   *   get:
   *     summary: Get FAQs by category
   *     tags: [Faqs]
   *     parameters:
   *       - in: path
   *         name: categoryId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Category ID
   *     responses:
   *       200:
   *         description: List of FAQs in the category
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
   *                     $ref: '#/components/schemas/Faq'
   *       400:
   *         description: Invalid category ID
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
  async getFaqsByCategory(req: Request, res: Response): Promise<void> {
    try {
      const categoryId = parseInt(req.params.categoryId || '0');
      
      if (isNaN(categoryId) || categoryId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid category ID'
        });
        return;
      }
      
      const faqs = await FaqService.getFaqsByCategory(categoryId);
      
      res.status(200).json({
        status: 'success',
        data: faqs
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
   * /api/faqs:
   *   post:
   *     summary: Create a new FAQ
   *     tags: [Faqs]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - question
   *               - answer
   *               - category_id
   *             properties:
   *               question:
   *                 type: string
   *                 description: FAQ question
   *                 example: "How do I reset my password?"
   *               answer:
   *                 type: string
   *                 description: FAQ answer
   *                 example: "You can reset your password by clicking the 'Forgot Password' link on the login page and following the instructions."
   *               category_id:
   *                 type: integer
   *                 description: Category ID
   *                 example: 1
   *               status:
   *                 type: string
   *                 maxLength: 60
   *                 description: FAQ status
   *                 enum: [published, draft]
   *                 example: "published"
   *     responses:
   *       201:
   *         description: Created FAQ
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 status:
   *                   type: string
   *                   example: success
   *                 data:
   *                   $ref: '#/components/schemas/Faq'
   *                 message:
   *                   type: string
   *                   example: FAQ created successfully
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
  async createFaq(req: Request, res: Response): Promise<void> {
    try {
      const { question, answer, category_id, status } = req.body;
      
      if (!question || !answer || !category_id) {
        res.status(400).json({
          status: 'error',
          message: 'Question, answer, and category ID are required'
        });
        return;
      }
      
      const faq = await FaqService.createFaq({
        question,
        answer,
        category_id,
        status: status || 'published'
      });
      
      res.status(201).json({
        status: 'success',
        data: faq,
        message: 'FAQ created successfully'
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
   * /api/faqs/{id}:
   *   put:
   *     summary: Update a FAQ
   *     tags: [Faqs]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: FAQ ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               question:
   *                 type: string
   *                 description: FAQ question
   *                 example: "How do I change my password?"
   *               answer:
   *                 type: string
   *                 description: FAQ answer
   *                 example: "You can change your password in your account settings by navigating to the Security section and clicking 'Change Password'."
   *               category_id:
   *                 type: integer
   *                 description: Category ID
   *                 example: 1
   *               status:
   *                 type: string
   *                 maxLength: 60
   *                 description: FAQ status
   *                 enum: [published, draft]
   *                 example: "published"
   *     responses:
   *       200:
   *         description: Updated FAQ
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 status:
   *                   type: string
   *                   example: success
   *                 data:
   *                   $ref: '#/components/schemas/Faq'
   *                 message:
   *                   type: string
   *                   example: FAQ updated successfully
   *       400:
   *         description: Bad request
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   *       404:
   *         description: FAQ not found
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
  async updateFaq(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const updateData = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid FAQ ID'
        });
        return;
      }
      
      const faq = await FaqService.updateFaq(id, updateData);
      
      if (!faq) {
        res.status(404).json({
          status: 'error',
          message: 'FAQ not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: faq,
        message: 'FAQ updated successfully'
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
   * /api/faqs/{id}:
   *   delete:
   *     summary: Delete a FAQ
   *     tags: [Faqs]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: FAQ ID
   *     responses:
   *       200:
   *         description: FAQ deleted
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
   *                   example: FAQ deleted successfully
   *       400:
   *         description: Bad request
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Error'
   *       404:
   *         description: FAQ not found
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
  async deleteFaq(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid FAQ ID'
        });
        return;
      }
      
      const success = await FaqService.deleteFaq(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'FAQ not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'FAQ deleted successfully'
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
   * /api/faqs/search:
   *   get:
   *     summary: Search FAQs by question or answer
   *     tags: [Faqs]
   *     parameters:
   *       - in: query
   *         name: q
   *         required: true
   *         schema:
   *           type: string
   *         description: Search query
   *         example: "password"
   *     responses:
   *       200:
   *         description: A list of matching FAQs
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
   *                     $ref: '#/components/schemas/Faq'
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
  async searchFaqs(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        res.status(400).json({
          status: 'error',
          message: 'Search query is required'
        });
        return;
      }
      
      const faqs = await FaqService.searchFaqs(query);
      
      res.status(200).json({
        status: 'success',
        data: faqs
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new FaqController();