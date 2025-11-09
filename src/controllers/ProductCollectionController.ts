import { Request, Response } from 'express';
import ProductCollectionService from '../services/ProductCollectionService';

class ProductCollectionController {
  /**
   * @swagger
   * /api/product-collections:
   *   get:
   *     summary: Get all product collections
   *     tags: [ProductCollections]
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
   *         description: A list of product collections
   *       500:
   *         description: Server error
   */
  async getAllCollections(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, status, is_featured } = req.query;
      const filter: any = {};
      
      if (status) {
        filter.status = status;
      }

      if (is_featured !== undefined) {
        filter.is_featured = parseInt(is_featured as string);
      }
      
      const collections = await ProductCollectionService.getAllCollections({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        filter
      });
      
      res.status(200).json({
        status: 'success',
        data: collections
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
   * /api/product-collections/{id}:
   *   get:
   *     summary: Get product collection by ID
   *     tags: [ProductCollections]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Collection ID
   *     responses:
   *       200:
   *         description: Collection details
   *       404:
   *         description: Collection not found
   *       500:
   *         description: Server error
   */
  async getCollectionById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid collection ID'
        });
        return;
      }
      
      const collection = await ProductCollectionService.getCollectionById(id);
      
      if (!collection) {
        res.status(404).json({
          status: 'error',
          message: 'Collection not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: collection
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
   * /api/product-collections/slug/{slug}:
   *   get:
   *     summary: Get product collection by slug
   *     tags: [ProductCollections]
   *     parameters:
   *       - in: path
   *         name: slug
   *         required: true
   *         schema:
   *           type: string
   *         description: Collection slug
   *     responses:
   *       200:
   *         description: Collection details
   *       404:
   *         description: Collection not found
   *       500:
   *         description: Server error
   */
  async getCollectionBySlug(req: Request, res: Response): Promise<void> {
    try {
      const slug = req.params.slug;
      
      if (!slug) {
        res.status(400).json({
          status: 'error',
          message: 'Collection slug is required'
        });
        return;
      }
      
      const collection = await ProductCollectionService.getCollectionBySlug(slug);
      
      if (!collection) {
        res.status(404).json({
          status: 'error',
          message: 'Collection not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: collection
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
   * /api/product-collections/{id}/products:
   *   get:
   *     summary: Get collection with its products
   *     tags: [ProductCollections]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Collection ID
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
   *         description: Collection with products
   *       404:
   *         description: Collection not found
   *       500:
   *         description: Server error
   */
  async getCollectionWithProducts(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { page, limit } = req.query;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid collection ID'
        });
        return;
      }
      
      const collection = await ProductCollectionService.getCollectionWithProducts(id, {
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined
      });
      
      if (!collection) {
        res.status(404).json({
          status: 'error',
          message: 'Collection not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: collection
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
   * /api/product-collections/featured:
   *   get:
   *     summary: Get featured product collections
   *     tags: [ProductCollections]
   *     responses:
   *       200:
   *         description: A list of featured collections
   *       500:
   *         description: Server error
   */
  async getFeaturedCollections(req: Request, res: Response): Promise<void> {
    try {
      const collections = await ProductCollectionService.getFeaturedCollections();
      
      res.status(200).json({
        status: 'success',
        data: collections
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
   * /api/product-collections:
   *   post:
   *     summary: Create a new product collection
   *     tags: [ProductCollections]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/ProductCollection'
   *     responses:
   *       201:
   *         description: Created collection
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async createCollection(req: Request, res: Response): Promise<void> {
    try {
      const collectionData = req.body;
      
      if (!collectionData.name) {
        res.status(400).json({
          status: 'error',
          message: 'Collection name is required'
        });
        return;
      }
      
      const collection = await ProductCollectionService.createCollection(collectionData);
      
      res.status(201).json({
        status: 'success',
        data: collection,
        message: 'Collection created successfully'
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
   * /api/product-collections/{id}:
   *   put:
   *     summary: Update a product collection
   *     tags: [ProductCollections]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Collection ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/ProductCollection'
   *     responses:
   *       200:
   *         description: Updated collection
   *       400:
   *         description: Bad request
   *       404:
   *         description: Collection not found
   *       500:
   *         description: Server error
   */
  async updateCollection(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const collectionData = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid collection ID'
        });
        return;
      }
      
      const collection = await ProductCollectionService.updateCollection(id, collectionData);
      
      if (!collection) {
        res.status(404).json({
          status: 'error',
          message: 'Collection not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: collection,
        message: 'Collection updated successfully'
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
   * /api/product-collections/{id}:
   *   delete:
   *     summary: Delete a product collection
   *     tags: [ProductCollections]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Collection ID
   *     responses:
   *       200:
   *         description: Collection deleted
   *       400:
   *         description: Bad request
   *       404:
   *         description: Collection not found
   *       500:
   *         description: Server error
   */
  async deleteCollection(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid collection ID'
        });
        return;
      }
      
      const success = await ProductCollectionService.deleteCollection(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Collection not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Collection deleted successfully'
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
   * /api/product-collections/search:
   *   get:
   *     summary: Search product collections by name or description
   *     tags: [ProductCollections]
   *     parameters:
   *       - in: query
   *         name: q
   *         required: true
   *         schema:
   *           type: string
   *         description: Search query
   *     responses:
   *       200:
   *         description: A list of matching collections
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async searchCollections(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        res.status(400).json({
          status: 'error',
          message: 'Search query is required'
        });
        return;
      }
      
      const collections = await ProductCollectionService.searchCollections(query);
      
      res.status(200).json({
        status: 'success',
        data: collections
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
   * /api/product-collections/{id}/products:
   *   put:
   *     summary: Update collection products
   *     tags: [ProductCollections]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Collection ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               product_ids:
   *                 type: array
   *                 items:
   *                   type: integer
   *     responses:
   *       200:
   *         description: Products updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Collection not found
   *       500:
   *         description: Server error
   */
  async updateCollectionProducts(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { product_ids } = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid collection ID'
        });
        return;
      }

      if (!Array.isArray(product_ids)) {
        res.status(400).json({
          status: 'error',
          message: 'product_ids must be an array'
        });
        return;
      }
      
      const success = await ProductCollectionService.updateCollectionProducts(id, product_ids);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Collection not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Collection products updated successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new ProductCollectionController();