import { Router } from 'express';
import SlugController from '../controllers/SlugController';
import { validateRequest } from '../middleware/validateRequest';
import { createSlugSchema, updateSlugSchema } from '../validation/SlugValidation';

const router = Router();

// Basic CRUD operations
router.get('/slugs', SlugController.getAllSlugs);
router.get('/slugs/search', SlugController.searchSlugs);
router.get('/slugs/:id', SlugController.getSlugById);
router.post('/slugs', validateRequest(createSlugSchema), SlugController.createSlug);
router.put('/slugs/:id', validateRequest(updateSlugSchema), SlugController.updateSlug);
router.delete('/slugs/:id', SlugController.deleteSlug);

// Additional operations
router.get('/slugs/key/:key', SlugController.getSlugByKey);
router.get('/slugs/reference', SlugController.getSlugByReference);
router.delete('/slugs/reference', SlugController.deleteSlugsByReference);

export default router;