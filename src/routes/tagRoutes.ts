import { Router } from 'express';
import TagController from '../controllers/TagController';
import { validateRequest } from '../middleware/validateRequest';
import { createTagSchema, updateTagSchema } from '../validation/TagValidation';

const router = Router();

// Basic CRUD operations
router.get('/tags', TagController.getAllTags);
router.get('/tags/search', TagController.searchTags);
router.get('/tags/:id', TagController.getTagById);
router.post('/tags', validateRequest(createTagSchema), TagController.createTag);
router.put('/tags/:id', validateRequest(updateTagSchema), TagController.updateTag);
router.delete('/tags/:id', TagController.deleteTag);

// Additional operations
router.get('/tags/:id/posts', TagController.getTagWithPosts);

export default router;