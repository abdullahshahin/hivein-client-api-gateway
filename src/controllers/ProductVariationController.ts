import { Request, Response } from 'express';
import ProductVariationService from '../services/ProductVariationService';

class ProductVariationController {
  /**
   * @swagger
   * /api/product-variations:
   *   get:
   *     summary: Get all product variations
   *     tags: [ProductVariations]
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
   *         name: configurable_product_id
   *         schema:
   *           type: integer
   *         description: Filter by configurable product ID
   *     responses:
   *       200:
   *         description: A list of product variations
   *       500:
   *         description: Server error
   */
  async getAllVariations(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, configurable_product_id } = req.query;
      const filter: any = {};
      
      if (configurable_product_id) {
        filter.configurable_product_id = parseInt(configurable_product_id as string);
      }
      
      const variations = await ProductVariationService.getAllVariations({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        filter
      });
      
      res.status(200).json({
        status: 'success',
        data: variations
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
   * /api/product-variations/product/{productId}:
   *   get:
   *     summary: Get variations by configurable product ID
   *     tags: [ProductVariations]
   *     parameters:
   *       - in: path
   *         name: productId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Configurable Product ID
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
   *         description: Variations for the configurable product
   *       400:
   *         description: Invalid product ID
   *       500:
   *         description: Server error
   */
  async getVariationsByProduct(req: Request, res: Response): Promise<void> {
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
      
      const variations = await ProductVariationService.getVariationsByProduct(productId, {
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined
      });
      
      res.status(200).json({
        status: 'success',
        data: variations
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
   * /api/product-variations/{id}:
   *   get:
   *     summary: Get product variation by ID
   *     tags: [ProductVariations]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Variation ID
   *     responses:
   *       200:
   *         description: Variation details
   *       404:
   *         description: Variation not found
   *       500:
   *         description: Server error
   */
  async getVariationById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid variation ID'
        });
        return;
      }
      
      const variation = await ProductVariationService.getVariationById(id);
      
      if (!variation) {
        res.status(404).json({
          status: 'error',
          message: 'Variation not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: variation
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
   * /api/product-variations:
   *   post:
   *     summary: Create a new product variation
   *     tags: [ProductVariations]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/ProductVariation'
   *     responses:
   *       201:
   *         description: Created variation
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async createVariation(req: Request, res: Response): Promise<void> {
    try {
      const variationData = req.body;
      
      if (!variationData.configurable_product_id) {
        res.status(400).json({
          status: 'error',
          message: 'Configurable product ID is required'
        });
        return;
      }
      
      const variation = await ProductVariationService.createVariation(variationData);
      
      res.status(201).json({
        status: 'success',
        data: variation,
        message: 'Variation created successfully'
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
   * /api/product-variations/{id}:
   *   put:
   *     summary: Update a product variation
   *     tags: [ProductVariations]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Variation ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/ProductVariation'
   *     responses:
   *       200:
   *         description: Updated variation
   *       400:
   *         description: Bad request
   *       404:
   *         description: Variation not found
   *       500:
   *         description: Server error
   */
  async updateVariation(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const variationData = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid variation ID'
        });
        return;
      }
      
      const variation = await ProductVariationService.updateVariation(id, variationData);
      
      if (!variation) {
        res.status(404).json({
          status: 'error',
          message: 'Variation not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: variation,
        message: 'Variation updated successfully'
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
   * /api/product-variations/{id}:
   *   delete:
   *     summary: Delete a product variation
   *     tags: [ProductVariations]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Variation ID
   *     responses:
   *       200:
   *         description: Variation deleted
   *       400:
   *         description: Bad request
   *       404:
   *         description: Variation not found
   *       500:
   *         description: Server error
   */
  async deleteVariation(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid variation ID'
        });
        return;
      }
      
      const success = await ProductVariationService.deleteVariation(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Variation not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Variation deleted successfully'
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
   * /api/product-variations/{id}/items:
   *   put:
   *     summary: Update variation items for a variation
   *     tags: [ProductVariations]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Variation ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               attribute_ids:
   *                 type: array
   *                 items:
   *                   type: integer
   *     responses:
   *       200:
   *         description: Variation items updated
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async updateVariationItems(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { attribute_ids } = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid variation ID'
        });
        return;
      }

      if (!Array.isArray(attribute_ids)) {
        res.status(400).json({
          status: 'error',
          message: 'attribute_ids must be an array'
        });
        return;
      }
      
      const success = await ProductVariationService.updateVariationItems(id, attribute_ids);
      
      if (!success) {
        res.status(500).json({
          status: 'error',
          message: 'Failed to update variation items'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Variation items updated successfully'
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
   * /api/product-variations/default/{productId}/{variationId}:
   *   put:
   *     summary: Set default variation for a configurable product
   *     tags: [ProductVariations]
   *     parameters:
   *       - in: path
   *         name: productId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Configurable Product ID
   *       - in: path
   *         name: variationId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Variation ID
   *     responses:
   *       200:
   *         description: Default variation set
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async setDefaultVariation(req: Request, res: Response): Promise<void> {
    try {
      const productId = parseInt(req.params.productId || '0');
      const variationId = parseInt(req.params.variationId || '0');
      
      if (isNaN(productId) || productId <= 0 || isNaN(variationId) || variationId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product or variation ID'
        });
        return;
      }
      
      const success = await ProductVariationService.setDefaultVariation(productId, variationId);
      
      if (!success) {
        res.status(400).json({
          status: 'error',
          message: 'Failed to set default variation'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Default variation set successfully'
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
   * /api/product-variations/default/{productId}:
   *   get:
   *     summary: Get default variation for a configurable product
   *     tags: [ProductVariations]
   *     parameters:
   *       - in: path
   *         name: productId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Configurable Product ID
   *     responses:
   *       200:
   *         description: Default variation
   *       404:
   *         description: No default variation found
   *       500:
   *         description: Server error
   */
  async getDefaultVariation(req: Request, res: Response): Promise<void> {
    try {
      const productId = parseInt(req.params.productId || '0');
      
      if (isNaN(productId) || productId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product ID'
        });
        return;
      }
      
      const variation = await ProductVariationService.getDefaultVariation(productId);
      
      if (!variation) {
        res.status(404).json({
          status: 'error',
          message: 'No default variation found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: variation
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new ProductVariationController();