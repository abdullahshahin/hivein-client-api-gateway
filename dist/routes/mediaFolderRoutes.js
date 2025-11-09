"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const MediaFolderController_1 = __importDefault(require("../controllers/MediaFolderController"));
const validateRequest_1 = require("../middleware/validateRequest");
const MediaValidation_1 = require("../validation/MediaValidation");
const router = express_1.default.Router();
// Get all media folders with optional filtering and pagination
router.get('/media/folders', MediaFolderController_1.default.getAllFolders);
// Search media folders
router.get('/media/folders/search', (0, validateRequest_1.validateRequest)(MediaValidation_1.searchQuerySchema, 'query'), MediaFolderController_1.default.searchFolders);
// Get folder hierarchy
router.get('/media/folders/hierarchy', MediaFolderController_1.default.getFolderHierarchy);
// Get root folders
router.get('/media/folders/root', MediaFolderController_1.default.getRootFolders);
// Get media folders by user
router.get('/media/folders/user/:userId', MediaFolderController_1.default.getFoldersByUser);
// Get media folder with files
router.get('/media/folders/:id/files', MediaFolderController_1.default.getFolderWithFiles);
// Get media folder by ID
router.get('/media/folders/:id', MediaFolderController_1.default.getFolderById);
// Create new media folder
router.post('/media/folders', (0, validateRequest_1.validateRequest)(MediaValidation_1.createMediaFolderSchema), MediaFolderController_1.default.createFolder);
// Update media folder
router.put('/media/folders/:id', (0, validateRequest_1.validateRequest)(MediaValidation_1.updateMediaFolderSchema), MediaFolderController_1.default.updateFolder);
// Delete media folder
router.delete('/media/folders/:id', MediaFolderController_1.default.deleteFolder);
exports.default = router;
