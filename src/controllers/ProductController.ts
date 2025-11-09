import { Request, Response } from 'express';
import ProductService from '../services/ProductService';

class ProductController {
  /**
   * @swagger
   * /api/products:
   *   get:
   *     summary: Get all products
   *     tags: [Products]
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
   *         name: brand_id
   *         schema:
   *           type: integer
   *         description: Filter by brand ID
   *       - in: query
   *         name: is_featured
   *         schema:
   *           type: integer
   *         description: Filter by featured status (0 or 1)
   *     responses:
   *       200:
   *         description: A list of products
   *       500:
   *         description: Server error
   */
  async getAllProducts(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, status, brand_id, is_featured } = req.query;
      const filter: any = {};
      
      if (status) {
        filter.status = status;
      }

      if (brand_id) {
        filter.brand_id = parseInt(brand_id as string);
      }

      if (is_featured !== undefined) {
        filter.is_featured = parseInt(is_featured as string);
      }
      
      const products = await ProductService.getAllProducts({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined,
        filter
      });
      
      res.status(200).json({
        status: 'success',
        data: products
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
   * /api/products/{id}:
   *   get:
   *     summary: Get product by ID
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Product ID
   *     responses:
   *       200:
   *         description: Product details
   *       404:
   *         description: Product not found
   *       500:
   *         description: Server error
   */
  async getProductById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product ID'
        });
        return;
      }
      
      const product = await ProductService.getProductById(id);
      
      if (!product) {
        res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: product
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
   * /api/products/sku/{sku}:
   *   get:
   *     summary: Get product by SKU
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: sku
   *         required: true
   *         schema:
   *           type: string
   *         description: Product SKU
   *     responses:
   *       200:
   *         description: Product details
   *       404:
   *         description: Product not found
   *       500:
   *         description: Server error
   */
  async getProductBySku(req: Request, res: Response): Promise<void> {
    try {
      const sku = req.params.sku;
      
      if (!sku) {
        res.status(400).json({
          status: 'error',
          message: 'Product SKU is required'
        });
        return;
      }
      
      const product = await ProductService.getProductBySku(sku);
      
      if (!product) {
        res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: product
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
   * /api/products/category/{categoryId}:
   *   get:
   *     summary: Get products by category
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: categoryId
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
   *         description: A list of products in the category
   *       400:
   *         description: Invalid category ID
   *       500:
   *         description: Server error
   */
  async getProductsByCategory(req: Request, res: Response): Promise<void> {
    try {
      const categoryId = parseInt(req.params.categoryId || '0');
      const { page, limit } = req.query;
      
      if (isNaN(categoryId) || categoryId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid category ID'
        });
        return;
      }
      
      const products = await ProductService.getProductsByCategory(categoryId, {
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined
      });
      
      res.status(200).json({
        status: 'success',
        data: products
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
   * /api/products/collection/{collectionId}:
   *   get:
   *     summary: Get products by collection
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: collectionId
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
   *         description: A list of products in the collection
   *       400:
   *         description: Invalid collection ID
   *       500:
   *         description: Server error
   */
  async getProductsByCollection(req: Request, res: Response): Promise<void> {
    try {
      const collectionId = parseInt(req.params.collectionId || '0');
      const { page, limit } = req.query;
      
      if (isNaN(collectionId) || collectionId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid collection ID'
        });
        return;
      }
      
      const products = await ProductService.getProductsByCollection(collectionId, {
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined
      });
      
      res.status(200).json({
        status: 'success',
        data: products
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
   * /api/products/label/{labelId}:
   *   get:
   *     summary: Get products by label
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: labelId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Label ID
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
   *         description: A list of products with the label
   *       400:
   *         description: Invalid label ID
   *       500:
   *         description: Server error
   */
  async getProductsByLabel(req: Request, res: Response): Promise<void> {
    try {
      const labelId = parseInt(req.params.labelId || '0');
      const { page, limit } = req.query;
      
      if (isNaN(labelId) || labelId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid label ID'
        });
        return;
      }
      
      const products = await ProductService.getProductsByLabel(labelId, {
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined
      });
      
      res.status(200).json({
        status: 'success',
        data: products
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
   * /api/products/tag/{tagId}:
   *   get:
   *     summary: Get products by tag
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: tagId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Tag ID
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
   *         description: A list of products with the tag
   *       400:
   *         description: Invalid tag ID
   *       500:
   *         description: Server error
   */
  async getProductsByTag(req: Request, res: Response): Promise<void> {
    try {
      const tagId = parseInt(req.params.tagId || '0');
      const { page, limit } = req.query;
      
      if (isNaN(tagId) || tagId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid tag ID'
        });
        return;
      }
      
      const products = await ProductService.getProductsByTag(tagId, {
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined
      });
      
      res.status(200).json({
        status: 'success',
        data: products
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
   * /api/products/featured:
   *   get:
   *     summary: Get featured products
   *     tags: [Products]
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
   *     responses:
   *       200:
   *         description: A list of featured products
   *       500:
   *         description: Server error
   */
  async getFeaturedProducts(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit } = req.query;
      
      const products = await ProductService.getFeaturedProducts({
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined
      });
      
      res.status(200).json({
        status: 'success',
        data: products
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
   * /api/products:
   *   post:
   *     summary: Create a new product
   *     tags: [Products]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Product'
   *     responses:
   *       201:
   *         description: Created product
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async createProduct(req: Request, res: Response): Promise<void> {
    try {
      const productData = req.body;
      
      if (!productData.name) {
        res.status(400).json({
          status: 'error',
          message: 'Product name is required'
        });
        return;
      }
      
      const product = await ProductService.createProduct(productData);
      
      res.status(201).json({
        status: 'success',
        data: product,
        message: 'Product created successfully'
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
   * /api/products/{id}:
   *   put:
   *     summary: Update a product
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Product ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Product'
   *     responses:
   *       200:
   *         description: Updated product
   *       400:
   *         description: Bad request
   *       404:
   *         description: Product not found
   *       500:
   *         description: Server error
   */
  async updateProduct(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const productData = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product ID'
        });
        return;
      }
      
      const product = await ProductService.updateProduct(id, productData);
      
      if (!product) {
        res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: product,
        message: 'Product updated successfully'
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
   * /api/products/{id}:
   *   delete:
   *     summary: Delete a product
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Product ID
   *     responses:
   *       200:
   *         description: Product deleted
   *       400:
   *         description: Bad request
   *       404:
   *         description: Product not found
   *       500:
   *         description: Server error
   */
  async deleteProduct(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product ID'
        });
        return;
      }
      
      const success = await ProductService.deleteProduct(id);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Product deleted successfully'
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
   * /api/products/search:
   *   get:
   *     summary: Search products by name, description, or SKU
   *     tags: [Products]
   *     parameters:
   *       - in: query
   *         name: q
   *         required: true
   *         schema:
   *           type: string
   *         description: Search query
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
   *         description: A list of matching products
   *       400:
   *         description: Bad request
   *       500:
   *         description: Server error
   */
  async searchProducts(req: Request, res: Response): Promise<void> {
    try {
      const query = req.query.q as string;
      const { page, limit } = req.query;
      
      if (!query) {
        res.status(400).json({
          status: 'error',
          message: 'Search query is required'
        });
        return;
      }
      
      const products = await ProductService.searchProducts(query, {
        page: page ? parseInt(page as string) : undefined,
        limit: limit ? parseInt(limit as string) : undefined
      });
      
      res.status(200).json({
        status: 'success',
        data: products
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
   * /api/products/{id}/categories:
   *   put:
   *     summary: Update product categories
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Product ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               category_ids:
   *                 type: array
   *                 items:
   *                   type: integer
   *     responses:
   *       200:
   *         description: Categories updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Product not found
   *       500:
   *         description: Server error
   */
  async updateProductCategories(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { category_ids } = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product ID'
        });
        return;
      }

      if (!Array.isArray(category_ids)) {
        res.status(400).json({
          status: 'error',
          message: 'category_ids must be an array'
        });
        return;
      }
      
      const success = await ProductService.updateProductCategories(id, category_ids);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Product categories updated successfully'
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
   * /api/products/{id}/collections:
   *   put:
   *     summary: Update product collections
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Product ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               collection_ids:
   *                 type: array
   *                 items:
   *                   type: integer
   *     responses:
   *       200:
   *         description: Collections updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Product not found
   *       500:
   *         description: Server error
   */
  async updateProductCollections(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { collection_ids } = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product ID'
        });
        return;
      }

      if (!Array.isArray(collection_ids)) {
        res.status(400).json({
          status: 'error',
          message: 'collection_ids must be an array'
        });
        return;
      }
      
      const success = await ProductService.updateProductCollections(id, collection_ids);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Product collections updated successfully'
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
   * /api/products/{id}/stock:
   *   put:
   *     summary: Update product stock
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Product ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               quantity:
   *                 type: integer
   *                 required: true
   *               stock_status:
   *                 type: string
   *                 description: Optional stock status override
   *     responses:
   *       200:
   *         description: Stock updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Product not found
   *       500:
   *         description: Server error
   */
  async updateProductStock(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { quantity, stock_status } = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product ID'
        });
        return;
      }

      if (quantity === undefined || isNaN(quantity)) {
        res.status(400).json({
          status: 'error',
          message: 'Valid quantity is required'
        });
        return;
      }
      
      const product = await ProductService.updateProductStock(id, quantity, stock_status);
      
      if (!product) {
        res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        data: product,
        message: 'Product stock updated successfully'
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
   * /api/products/{id}/labels:
   *   put:
   *     summary: Update product labels
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Product ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               label_ids:
   *                 type: array
   *                 items:
   *                   type: integer
   *     responses:
   *       200:
   *         description: Labels updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Product not found
   *       500:
   *         description: Server error
   */
  async updateProductLabels(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { label_ids } = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product ID'
        });
        return;
      }

      if (!Array.isArray(label_ids)) {
        res.status(400).json({
          status: 'error',
          message: 'label_ids must be an array'
        });
        return;
      }
      
      const success = await ProductService.updateProductLabels(id, label_ids);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Product labels updated successfully'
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
   * /api/products/{id}/labels/{labelId}:
   *   post:
   *     summary: Add label to product
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Product ID
   *       - in: path
   *         name: labelId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Label ID
   *     responses:
   *       200:
   *         description: Label added to product
   *       400:
   *         description: Bad request
   *       404:
   *         description: Product not found
   *       500:
   *         description: Server error
   */
  async addLabelToProduct(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const labelId = parseInt(req.params.labelId || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product ID'
        });
        return;
      }

      if (isNaN(labelId) || labelId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid label ID'
        });
        return;
      }
      
      const success = await ProductService.addLabelToProduct(id, labelId);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Label added to product successfully'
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
   * /api/products/{id}/labels/{labelId}:
   *   delete:
   *     summary: Remove label from product
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Product ID
   *       - in: path
   *         name: labelId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Label ID
   *     responses:
   *       200:
   *         description: Label removed from product
   *       400:
   *         description: Bad request
   *       404:
   *         description: Product not found
   *       500:
   *         description: Server error
   */
  async removeLabelFromProduct(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const labelId = parseInt(req.params.labelId || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product ID'
        });
        return;
      }

      if (isNaN(labelId) || labelId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid label ID'
        });
        return;
      }
      
      const success = await ProductService.removeLabelFromProduct(id, labelId);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Label removed from product successfully'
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
   * /api/products/{id}/tags:
   *   put:
   *     summary: Update product tags
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Product ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               tag_ids:
   *                 type: array
   *                 items:
   *                   type: integer
   *     responses:
   *       200:
   *         description: Tags updated
   *       400:
   *         description: Bad request
   *       404:
   *         description: Product not found
   *       500:
   *         description: Server error
   */
  async updateProductTags(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const { tag_ids } = req.body;
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product ID'
        });
        return;
      }

      if (!Array.isArray(tag_ids)) {
        res.status(400).json({
          status: 'error',
          message: 'tag_ids must be an array'
        });
        return;
      }
      
      const success = await ProductService.updateProductTags(id, tag_ids);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Product tags updated successfully'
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
   * /api/products/{id}/tags/{tagId}:
   *   post:
   *     summary: Add tag to product
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Product ID
   *       - in: path
   *         name: tagId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Tag ID
   *     responses:
   *       200:
   *         description: Tag added to product
   *       400:
   *         description: Bad request
   *       404:
   *         description: Product not found
   *       500:
   *         description: Server error
   */
  async addTagToProduct(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const tagId = parseInt(req.params.tagId || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product ID'
        });
        return;
      }

      if (isNaN(tagId) || tagId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid tag ID'
        });
        return;
      }
      
      const success = await ProductService.addTagToProduct(id, tagId);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Tag added to product successfully'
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
   * /api/products/{id}/tags/{tagId}:
   *   delete:
   *     summary: Remove tag from product
   *     tags: [Products]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Product ID
   *       - in: path
   *         name: tagId
   *         required: true
   *         schema:
   *           type: integer
   *         description: Tag ID
   *     responses:
   *       200:
   *         description: Tag removed from product
   *       400:
   *         description: Bad request
   *       404:
   *         description: Product not found
   *       500:
   *         description: Server error
   */
  async removeTagFromProduct(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id || '0');
      const tagId = parseInt(req.params.tagId || '0');
      
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid product ID'
        });
        return;
      }

      if (isNaN(tagId) || tagId <= 0) {
        res.status(400).json({
          status: 'error',
          message: 'Invalid tag ID'
        });
        return;
      }
      
      const success = await ProductService.removeTagFromProduct(id, tagId);
      
      if (!success) {
        res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
        return;
      }
      
      res.status(200).json({
        status: 'success',
        message: 'Tag removed from product successfully'
      });
    } catch (error: any) {
      res.status(500).json({
        status: 'error',
        message: error.message
      });
    }
  }
}

export default new ProductController();