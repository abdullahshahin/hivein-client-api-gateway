import { Router } from 'express';
import TestimonialController from '../controllers/TestimonialController';
import { validateRequest } from '../middleware/validateRequest';
import { createTestimonialSchema, updateTestimonialSchema } from '../validation/TestimonialValidation';

const router = Router();

// Basic CRUD operations
router.get('/testimonials', TestimonialController.getAllTestimonials);
router.get('/testimonials/search', TestimonialController.searchTestimonials);
router.get('/testimonials/published', TestimonialController.getPublishedTestimonials);
router.get('/testimonials/:id', TestimonialController.getTestimonialById);
router.post('/testimonials', validateRequest(createTestimonialSchema), TestimonialController.createTestimonial);
router.put('/testimonials/:id', validateRequest(updateTestimonialSchema), TestimonialController.updateTestimonial);
router.delete('/testimonials/:id', TestimonialController.deleteTestimonial);

export default router;