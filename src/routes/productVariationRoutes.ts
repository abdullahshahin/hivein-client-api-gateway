import { Router } from 'express';
import ProductVariationController from '../controllers/ProductVariationController';
import { validateRequest } from '../middleware/validateRequest';
import { createVariationSchema, updateVariationSchema, updateVariationItemsSchema } from '../validation/ProductVariationValidation';

const router = Router();

// Basic CRUD operations
router.get('/product-variations', ProductVariationController.getAllVariations);
router.get('/product-variations/product/:productId', ProductVariationController.getVariationsByProduct);
router.get('/product-variations/:id', ProductVariationController.getVariationById);
router.post('/product-variations', validateRequest(createVariationSchema), ProductVariationController.createVariation);
router.put('/product-variations/:id', validateRequest(updateVariationSchema), ProductVariationController.updateVariation);
router.delete('/product-variations/:id', ProductVariationController.deleteVariation);

// Special operations
router.put('/product-variations/:id/items', validateRequest(updateVariationItemsSchema), ProductVariationController.updateVariationItems);
router.put('/product-variations/default/:productId/:variationId', ProductVariationController.setDefaultVariation);
router.get('/product-variations/default/:productId', ProductVariationController.getDefaultVariation);

export default router;