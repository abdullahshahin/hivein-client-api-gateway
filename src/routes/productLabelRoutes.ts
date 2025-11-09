import { Router } from 'express';
import ProductLabelController from '../controllers/ProductLabelController';
import { validateRequest } from '../middleware/validateRequest';
import { createProductLabelSchema, updateProductLabelSchema, updateLabelProductsSchema } from '../validation/ProductLabelValidation';

const router = Router();

// Basic CRUD operations
router.get('/product-labels', ProductLabelController.getAllLabels);
router.get('/product-labels/search', ProductLabelController.searchLabels);
router.get('/product-labels/:id', ProductLabelController.getLabelById);
router.post('/product-labels', validateRequest(createProductLabelSchema), ProductLabelController.createLabel);
router.put('/product-labels/:id', validateRequest(updateProductLabelSchema), ProductLabelController.updateLabel);
router.delete('/product-labels/:id', ProductLabelController.deleteLabel);

// Special operations
router.get('/product-labels/:id/products', ProductLabelController.getLabelWithProducts);
router.put('/product-labels/:id/products', validateRequest(updateLabelProductsSchema), ProductLabelController.updateLabelProducts);

export default router;