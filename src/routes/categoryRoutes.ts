import { Router } from 'express';
import CategoryController from '../controllers/CategoryController';
import { validateRequest } from '../middleware/validateRequest';
import { createCategorySchema, updateCategorySchema } from '../validation/CategoryValidation';

const router = Router();

router.get('/categories', CategoryController.getAllCategories);
router.get('/categories/hierarchy', CategoryController.getCategoryHierarchy);
router.get('/categories/search', CategoryController.searchCategories);
router.get('/categories/:id', CategoryController.getCategoryById);
router.post('/categories', validateRequest(createCategorySchema), CategoryController.createCategory);
router.put('/categories/:id', validateRequest(updateCategorySchema), CategoryController.updateCategory);
router.delete('/categories/:id', CategoryController.deleteCategory);

export default router;