import { Router } from 'express';
import ProductCategoryController from '../controllers/ProductCategoryController';
import { validateRequest } from '../middleware/validateRequest';
import { createProductCategorySchema, updateProductCategorySchema, updatePositionsSchema } from '../validation/ProductCategoryValidation';

const router = Router();

// Basic CRUD operations
router.get('/product-categories', ProductCategoryController.getAllCategories);
router.get('/product-categories/search', ProductCategoryController.searchCategories);
router.get('/product-categories/hierarchy', ProductCategoryController.getCategoryHierarchy);
router.get('/product-categories/featured', ProductCategoryController.getFeaturedCategories);
router.get('/product-categories/root', ProductCategoryController.getRootCategories);
router.get('/product-categories/:id', ProductCategoryController.getCategoryById);
router.post('/product-categories', validateRequest(createProductCategorySchema), ProductCategoryController.createCategory);
router.put('/product-categories/:id', validateRequest(updateProductCategorySchema), ProductCategoryController.updateCategory);
router.delete('/product-categories/:id', ProductCategoryController.deleteCategory);

// Special operations
router.get('/product-categories/:id/products', ProductCategoryController.getCategoryWithProducts);
router.get('/product-categories/:id/children', ProductCategoryController.getCategoryChildren);
router.put('/product-categories/positions', validateRequest(updatePositionsSchema), ProductCategoryController.updateCategoryPositions);

export default router;