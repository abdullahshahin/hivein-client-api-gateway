"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const MediaFileController_1 = __importDefault(require("../controllers/MediaFileController"));
const validateRequest_1 = require("../middleware/validateRequest");
const fileUpload_1 = require("../middleware/fileUpload");
const MediaValidation_1 = require("../validation/MediaValidation");
const UnsplashValidation_1 = require("../validation/UnsplashValidation");
const router = express_1.default.Router();
// File upload endpoints (these should come first to avoid conflicts)
router.post('/media/files/upload', fileUpload_1.uploadSingle, fileUpload_1.handleMulterError, fileUpload_1.processUploadedFiles, MediaFileController_1.default.uploadFile);
router.post('/media/files/upload-multiple', fileUpload_1.uploadMultiple, fileUpload_1.handleMulterError, MediaFileController_1.default.uploadMultipleFiles);
router.post('/media/files/upload-from-url', (0, validateRequest_1.validateRequest)(MediaValidation_1.uploadFromUrlSchema), MediaFileController_1.default.uploadFromUrl);
router.post('/media/files/url-info', (0, validateRequest_1.validateRequest)(MediaValidation_1.fileInfoUrlSchema), MediaFileController_1.default.getUrlFileInfo);
// Get all media files with optional filtering and pagination
router.get('/media/files', MediaFileController_1.default.getAllFiles);
// Search media files
router.get('/media/files/search', (0, validateRequest_1.validateRequest)(MediaValidation_1.searchQuerySchema, 'query'), MediaFileController_1.default.searchFiles);
// Get media files by MIME type
router.get('/media/files/type/:mimeType', MediaFileController_1.default.getFilesByMimeType);
// Get media files by folder
router.get('/media/files/folder/:folderId', MediaFileController_1.default.getFilesByFolder);
// Get media files by user
router.get('/media/files/user/:userId', MediaFileController_1.default.getFilesByUser);
// Get media file by ID
router.get('/media/files/:id', MediaFileController_1.default.getFileById);
// Create new media file
router.post('/media/files', (0, validateRequest_1.validateRequest)(MediaValidation_1.createMediaFileSchema), MediaFileController_1.default.createFile);
// Update media file
router.put('/media/files/:id', (0, validateRequest_1.validateRequest)(MediaValidation_1.updateMediaFileSchema), MediaFileController_1.default.updateFile);
// Delete media file
router.delete('/media/files/:id', MediaFileController_1.default.deleteFile);
// === New Unsplash Integration Routes ===
// Search Unsplash photos
router.get('/media/files/unsplash/search', (0, UnsplashValidation_1.validateUnsplashRequest)(UnsplashValidation_1.unsplashSearchValidation), MediaFileController_1.default.searchUnsplashPhotos);
// Get photos by industry
router.get('/media/files/unsplash/industry/:industry', (0, UnsplashValidation_1.validateUnsplashRequest)(UnsplashValidation_1.unsplashIndustryValidation), MediaFileController_1.default.getUnsplashIndustryPhotos);
// Get photos by product type
router.get('/media/files/unsplash/product/:productType', (0, UnsplashValidation_1.validateUnsplashRequest)(UnsplashValidation_1.unsplashProductValidation), MediaFileController_1.default.getUnsplashProductPhotos);
// Get photos by mood/style
router.get('/media/files/unsplash/mood/:mood', (0, UnsplashValidation_1.validateUnsplashRequest)(UnsplashValidation_1.unsplashMoodValidation), MediaFileController_1.default.getUnsplashMoodPhotos);
exports.default = router;
