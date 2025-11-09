import express from 'express';
import MediaFolderController from '../controllers/MediaFolderController';
import { validateRequest } from '../middleware/validateRequest';
import { 
  createMediaFolderSchema, 
  updateMediaFolderSchema,
  searchQuerySchema
} from '../validation/MediaValidation';

const router = express.Router();

// Get all media folders with optional filtering and pagination
router.get('/media/folders', MediaFolderController.getAllFolders);

// Search media folders
router.get('/media/folders/search', validateRequest(searchQuerySchema, 'query'), MediaFolderController.searchFolders);

// Get folder hierarchy
router.get('/media/folders/hierarchy', MediaFolderController.getFolderHierarchy);

// Get root folders
router.get('/media/folders/root', MediaFolderController.getRootFolders);

// Get media folders by user
router.get('/media/folders/user/:userId', MediaFolderController.getFoldersByUser);

// Get media folder with files
router.get('/media/folders/:id/files', MediaFolderController.getFolderWithFiles);

// Get media folder by ID
router.get('/media/folders/:id', MediaFolderController.getFolderById);

// Create new media folder
router.post('/media/folders', validateRequest(createMediaFolderSchema), MediaFolderController.createFolder);

// Update media folder
router.put('/media/folders/:id', validateRequest(updateMediaFolderSchema), MediaFolderController.updateFolder);

// Delete media folder
router.delete('/media/folders/:id', MediaFolderController.deleteFolder);

export default router;