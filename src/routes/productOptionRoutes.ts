import { Router } from 'express';
import ProductOptionController from '../controllers/ProductOptionController';
import { validateRequest } from '../middleware/validateRequest';
import { createOptionSchema, updateOptionSchema, createOptionValueSchema, updateOptionValueSchema } from '../validation/ProductOptionValidation';

const router = Router();

// Product Option CRUD operations
router.get('/product-options', ProductOptionController.getAllOptions);
router.get('/product-options/product/:productId', ProductOptionController.getOptionsByProduct);
router.get('/product-options/:id', ProductOptionController.getOptionById);
router.post('/product-options', validateRequest(createOptionSchema), ProductOptionController.createOption);
router.put('/product-options/:id', validateRequest(updateOptionSchema), ProductOptionController.updateOption);
router.delete('/product-options/:id', ProductOptionController.deleteOption);

// Product Option Value CRUD operations
router.get('/product-option-values/:id', ProductOptionController.getOptionValueById);
router.post('/product-option-values', validateRequest(createOptionValueSchema), ProductOptionController.createOptionValue);
router.put('/product-option-values/:id', validateRequest(updateOptionValueSchema), ProductOptionController.updateOptionValue);
router.delete('/product-option-values/:id', ProductOptionController.deleteOptionValue);

export default router;