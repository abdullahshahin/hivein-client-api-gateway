import { Router } from 'express';
import ProductController from '../controllers/ProductController';
import { validateRequest } from '../middleware/validateRequest';
import { createProductSchema, updateProductSchema, updateCategoriesSchema, updateCollectionsSchema, updateStockSchema, updateLabelsSchema, updateTagsSchema } from '../validation/ProductValidation';

const router = Router();

// Basic CRUD operations
router.get('/products', ProductController.getAllProducts);
router.get('/products/search', ProductController.searchProducts);
router.get('/products/featured', ProductController.getFeaturedProducts);
router.get('/products/:id', ProductController.getProductById);
router.post('/products', validateRequest(createProductSchema), ProductController.createProduct);
router.put('/products/:id', validateRequest(updateProductSchema), ProductController.updateProduct);
router.delete('/products/:id', ProductController.deleteProduct);

// Special operations
router.get('/products/sku/:sku', ProductController.getProductBySku);
router.get('/products/category/:categoryId', ProductController.getProductsByCategory);
router.get('/products/collection/:collectionId', ProductController.getProductsByCollection);
router.get('/products/label/:labelId', ProductController.getProductsByLabel);
router.get('/products/tag/:tagId', ProductController.getProductsByTag);

// Relationship management
router.put('/products/:id/categories', validateRequest(updateCategoriesSchema), ProductController.updateProductCategories);
router.put('/products/:id/collections', validateRequest(updateCollectionsSchema), ProductController.updateProductCollections);
router.put('/products/:id/labels', validateRequest(updateLabelsSchema), ProductController.updateProductLabels);
router.put('/products/:id/tags', validateRequest(updateTagsSchema), ProductController.updateProductTags);

// Label management
router.post('/products/:id/labels/:labelId', ProductController.addLabelToProduct);
router.delete('/products/:id/labels/:labelId', ProductController.removeLabelFromProduct);

// Tag management
router.post('/products/:id/tags/:tagId', ProductController.addTagToProduct);
router.delete('/products/:id/tags/:tagId', ProductController.removeTagFromProduct);

// Stock management
router.put('/products/:id/stock', validateRequest(updateStockSchema), ProductController.updateProductStock);

export default router;