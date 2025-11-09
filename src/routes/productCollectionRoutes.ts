import { Router } from 'express';
import ProductCollectionController from '../controllers/ProductCollectionController';
import { validateRequest } from '../middleware/validateRequest';
import { createProductCollectionSchema, updateProductCollectionSchema, updateCollectionProductsSchema } from '../validation/ProductCollectionValidation';

const router = Router();

// Basic CRUD operations
router.get('/product-collections', ProductCollectionController.getAllCollections);
router.get('/product-collections/search', ProductCollectionController.searchCollections);
router.get('/product-collections/featured', ProductCollectionController.getFeaturedCollections);
router.get('/product-collections/:id', ProductCollectionController.getCollectionById);
router.post('/product-collections', validateRequest(createProductCollectionSchema), ProductCollectionController.createCollection);
router.put('/product-collections/:id', validateRequest(updateProductCollectionSchema), ProductCollectionController.updateCollection);
router.delete('/product-collections/:id', ProductCollectionController.deleteCollection);

// Special operations
router.get('/product-collections/slug/:slug', ProductCollectionController.getCollectionBySlug);
router.get('/product-collections/:id/products', ProductCollectionController.getCollectionWithProducts);
router.put('/product-collections/:id/products', validateRequest(updateCollectionProductsSchema), ProductCollectionController.updateCollectionProducts);

export default router;