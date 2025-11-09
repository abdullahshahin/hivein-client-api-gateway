import { Router } from 'express';
import PostController from '../controllers/PostController';
import { validateRequest } from '../middleware/validateRequest';
import { 
  createPostSchema, 
  updatePostSchema, 
  updatePostTagsSchema,
  updatePostCategoriesSchema 
} from '../validation/PostValidation';

const router = Router();

// Basic CRUD operations
router.get('/posts', PostController.getAllPosts);
router.get('/posts/search', PostController.searchPosts);
router.get('/posts/featured', PostController.getFeaturedPosts);
router.get('/posts/:id', PostController.getPostById);
router.post('/posts', validateRequest(createPostSchema), PostController.createPost);
router.put('/posts/:id', validateRequest(updatePostSchema), PostController.updatePost);
router.delete('/posts/:id', PostController.deletePost);

// Additional operations
router.post('/posts/:id/increment-views', PostController.incrementViews);
router.put('/posts/:id/tags', validateRequest(updatePostTagsSchema), PostController.updatePostTags);
router.put('/posts/:id/categories', validateRequest(updatePostCategoriesSchema), PostController.updatePostCategories);

export default router;