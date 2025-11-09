import { Router } from 'express';
import ProductTagController from '../controllers/ProductTagController';
import { validateRequest } from '../middleware/validateRequest';
import { createProductTagSchema, updateProductTagSchema, updateTagProductsSchema } from '../validation/ProductTagValidation';

const router = Router();

// Basic CRUD operations
router.get('/product-tags', ProductTagController.getAllTags);
router.get('/product-tags/search', ProductTagController.searchTags);
router.get('/product-tags/:id', ProductTagController.getTagById);
router.post('/product-tags', validateRequest(createProductTagSchema), ProductTagController.createTag);
router.put('/product-tags/:id', validateRequest(updateProductTagSchema), ProductTagController.updateTag);
router.delete('/product-tags/:id', ProductTagController.deleteTag);

// Special operations
router.get('/product-tags/:id/products', ProductTagController.getTagWithProducts);
router.put('/product-tags/:id/products', validateRequest(updateTagProductsSchema), ProductTagController.updateTagProducts);

export default router;