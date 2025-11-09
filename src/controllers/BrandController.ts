import { Request, Response } from 'express';
import BrandService from '../services/BrandService';

class BrandController {
  /**
   * @swagger
   * /api/brands:
   *   get:
   *     summary: Get all brands
   *     tags: [Brands]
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
   *           type: boolean
   *         description: Filter by featured status
   *     responses:
   *       200:
   *         description: A list of brands
   *       500:
   *         description: Server error
   */
  async getAllBrands(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, status, is_featured } = req.query;
      const filter: any = {};
      
      if (status) {
        filter.status = status;
      }

      if (is_featured !== undefined) {
        filter.is_featured = is_featured === 'true' ? 1 : 0;
      }
      
      const brands = await BrandService.getAllBrands({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        filter
      });
      
      res.status(200).json({
        status: 'success',
        data: brands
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
   * /api/brands/featured:
   *   get:
   *     summary: Get featured brands
   *     tags: [Brands]
   *     responses:
   *       200:
   *         description: A list of featured brands
   *       500:
   *         description: Server error
   */
  async getFeaturedBrands(req: Request, res: Response): Promise<void> {
    try {
      const brands = await BrandService.getFeaturedBrands();
      
      res.status(200).json({
        status: 'success',
        data: brands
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
   * /api/brands/{id}:
   *   get:
   *     summary: Get brand by ID
   *     tags: [Brands]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Brand ID
   *     responses:
   *       200:
   *         description: Brand details
   *       404:
   *         description: Brand not found
   *       500:
   *         description: Server error
   */
  async getBrandById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid brand ID'
        });
        return;
      }
      
      const brand = await BrandService.getBrandById(id);
      
      if (!brand) {
        res.status(404).json({
          status: 'error',
          message: 'Brand not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: brand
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
   * /api/brands:
   *   post:
   *     summary: Create a new brand
   *     tags: [Brands]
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
   *               description:
   *                 type: string
   *               website:
   *                 type: string
   *               logo:
   *                 type: string
   *               status:
   *                 type: string
   *               order:
   *                 type: integer
   *               is_featured:
   *                 type: integer
   *     responses:
   *       201:
   *         description: Created brand
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async createBrand(req: Request, res: Response): Promise<void> {
    try {
      const brand = await BrandService.createBrand(req.body);
      
      res.status(201).json({
        status: 'success',
        data: brand,
        message: 'Brand created successfully'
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
   * /api/brands/{id}:
   *   put:
   *     summary: Update a brand
   *     tags: [Brands]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Brand ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               description:
   *                 type: string
   *               website:
   *                 type: string
   *               logo:
   *                 type: string
   *               status:
   *                 type: string
   *               order:
   *                 type: integer
   *               is_featured:
   *                 type: integer
   *     responses:
   *       200:
   *         description: Updated brand
   *       400:
   *         description: Bad request
   *       404:
   *         description: Brand not found
   *       500:
   *         description: Server error
   */
  async updateBrand(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid brand ID'
        });
        return;
      }
      
      const brand = await BrandService.updateBrand(id, req.body);
      
      if (!brand) {
        res.status(404).json({
          status: 'error',
          message: 'Brand not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: brand,
        message: 'Brand updated successfully'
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
   * /api/brands/{id}:
   *   delete:
   *     summary: Delete a brand
   *     tags: [Brands]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Brand ID
   *     responses:
   *       200:
   *         description: Brand deleted
   *       400:
   *         description: Bad request
   *       404:
   *         description: Brand not found
   *       500:
   *         description: Server error
   */
  async deleteBrand(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid brand ID'
        });
        return;
      }
      
      const success = await BrandService.deleteBrand(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Brand not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Brand deleted successfully'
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
   * /api/brands/search:
   *   get:
   *     summary: Search brands by name or description
   *     tags: [Brands]
   *     parameters:
   *       - in: query
   *         name: q
   *         required: true
   *         schema:
   *           type: string
   *         description: Search query
   *     responses:
   *       200:
   *         description: A list of matching brands
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async searchBrands(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        res.status(400).json({
          status: 'error',
          message: 'Search query is required'
        });
        return;
      }
      
      const brands = await BrandService.searchBrands(query);
      
      res.status(200).json({
        status: 'success',
        data: brands
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new BrandController();