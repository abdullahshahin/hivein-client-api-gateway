import { Router } from 'express';
import FaqController from '../controllers/FaqController';
import FaqCategoryController from '../controllers/FaqCategoryController';
import { validateRequest } from '../middleware/validateRequest';
import { createFaqSchema, updateFaqSchema, createFaqCategorySchema, updateFaqCategorySchema } from '../validation/FaqValidation';

const router = Router();

// FAQ Category routes
router.get('/faq-categories', FaqCategoryController.getAllCategories);
router.get('/faq-categories/:id', FaqCategoryController.getCategoryById);
router.get('/faq-categories/:id/faqs', FaqCategoryController.getCategoryWithFaqs);
router.post('/faq-categories', validateRequest(createFaqCategorySchema), FaqCategoryController.createCategory);
router.put('/faq-categories/:id', validateRequest(updateFaqCategorySchema), FaqCategoryController.updateCategory);
router.delete('/faq-categories/:id', FaqCategoryController.deleteCategory);

// FAQ routes
router.get('/faqs', FaqController.getAllFaqs);
router.get('/faqs/search', FaqController.searchFaqs);
router.get('/faqs/:id', FaqController.getFaqById);
router.get('/faqs/category/:categoryId', FaqController.getFaqsByCategory);
router.post('/faqs', validateRequest(createFaqSchema), FaqController.createFaq);
router.put('/faqs/:id', validateRequest(updateFaqSchema), FaqController.updateFaq);
router.delete('/faqs/:id', FaqController.deleteFaq);

export default router;