import express from 'express';
import MediaFileController from '../controllers/MediaFileController';
import { validateRequest } from '../middleware/validateRequest';
import { uploadSingle, uploadMultiple, handleMulterError, processUploadedFiles } from '../middleware/fileUpload';
import { 
    createMediaFileSchema, 
    updateMediaFileSchema,
    uploadFromUrlSchema,
    fileInfoUrlSchema,
    searchQuerySchema
} from '../validation/MediaValidation';

import {
    validateUnsplashRequest,
    unsplashSearchValidation,
    unsplashIndustryValidation,
    unsplashProductValidation,
    unsplashMoodValidation,
  } from '../validation/UnsplashValidation';

const router = express.Router();

// File upload endpoints (these should come first to avoid conflicts)
router.post('/media/files/upload', uploadSingle, handleMulterError, processUploadedFiles, MediaFileController.uploadFile);
router.post('/media/files/upload-multiple', uploadMultiple, handleMulterError, MediaFileController.uploadMultipleFiles);
router.post('/media/files/upload-from-url', validateRequest(uploadFromUrlSchema), MediaFileController.uploadFromUrl);
router.post('/media/files/url-info', validateRequest(fileInfoUrlSchema), MediaFileController.getUrlFileInfo);


// Get all media files with optional filtering and pagination
router.get('/media/files', MediaFileController.getAllFiles);

// Search media files
router.get('/media/files/search', validateRequest(searchQuerySchema, 'query'), MediaFileController.searchFiles);

// Get media files by MIME type
router.get('/media/files/type/:mimeType', MediaFileController.getFilesByMimeType);

// Get media files by folder
router.get('/media/files/folder/:folderId', MediaFileController.getFilesByFolder);

// Get media files by user
router.get('/media/files/user/:userId', MediaFileController.getFilesByUser);

// Get media file by ID
router.get('/media/files/:id', MediaFileController.getFileById);

// Create new media file
router.post('/media/files', validateRequest(createMediaFileSchema), MediaFileController.createFile);

// Update media file
router.put('/media/files/:id', validateRequest(updateMediaFileSchema), MediaFileController.updateFile);

// Delete media file
router.delete('/media/files/:id', MediaFileController.deleteFile);

// === New Unsplash Integration Routes ===

// Search Unsplash photos
router.get('/media/files/unsplash/search', 
  validateUnsplashRequest(unsplashSearchValidation), 
  MediaFileController.searchUnsplashPhotos
);

// Get photos by industry
router.get('/media/files/unsplash/industry/:industry', 
  validateUnsplashRequest(unsplashIndustryValidation), 
  MediaFileController.getUnsplashIndustryPhotos
);

// Get photos by product type
router.get('/media/files/unsplash/product/:productType', 
  validateUnsplashRequest(unsplashProductValidation), 
  MediaFileController.getUnsplashProductPhotos
);

// Get photos by mood/style
router.get('/media/files/unsplash/mood/:mood', 
  validateUnsplashRequest(unsplashMoodValidation), 
  MediaFileController.getUnsplashMoodPhotos
);


export default router;