import { Router } from 'express';
import ProductCrossSaleController from '../controllers/ProductCrossSaleController';
import { validateRequest } from '../middleware/validateRequest';
import { createCrossSaleSchema, updateCrossSaleSchema, updateProductCrossSalesSchema } from '../validation/ProductCrossSaleValidation';

const router = Router();

// Basic CRUD operations
router.get('/product-cross-sales', ProductCrossSaleController.getAllCrossSales);
router.get('/product-cross-sales/product/:productId', ProductCrossSaleController.getCrossSalesByProduct);
router.post('/product-cross-sales', validateRequest(createCrossSaleSchema), ProductCrossSaleController.createCrossSale);
router.put('/product-cross-sales/:fromProductId/:toProductId', validateRequest(updateCrossSaleSchema), ProductCrossSaleController.updateCrossSale);
router.delete('/product-cross-sales/:fromProductId/:toProductId', ProductCrossSaleController.deleteCrossSale);

// Bulk operations
router.put('/product-cross-sales/product/:productId', validateRequest(updateProductCrossSalesSchema), ProductCrossSaleController.updateProductCrossSales);

export default router;