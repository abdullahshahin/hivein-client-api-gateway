"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const BatchOperationsController_1 = __importDefault(require("../controllers/BatchOperationsController"));
const validateRequest_1 = require("../middleware/validateRequest");
const joi_1 = __importDefault(require("joi"));
const router = express_1.default.Router();
// Validation schemas
const moveFilesSchema = joi_1.default.object({
    file_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).min(1).required(),
    folder_id: joi_1.default.number().integer().min(0).required()
});
const deleteFilesSchema = joi_1.default.object({
    file_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).min(1).required(),
    confirm: joi_1.default.boolean().valid(true).required()
});
const optimizeImagesSchema = joi_1.default.object({
    file_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).min(1).required(),
    quality: joi_1.default.number().integer().min(1).max(100).default(85),
    format: joi_1.default.string().valid('jpeg', 'png', 'webp').default('jpeg'),
    progressive: joi_1.default.boolean().default(true)
});
const generateThumbnailsSchema = joi_1.default.object({
    file_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).min(1).required(),
    sizes: joi_1.default.array().items(joi_1.default.object({
        width: joi_1.default.number().integer().positive().required(),
        height: joi_1.default.number().integer().positive().required(),
        suffix: joi_1.default.string().required()
    })).optional()
});
const duplicateFilesSchema = joi_1.default.object({
    file_ids: joi_1.default.array().items(joi_1.default.number().integer().positive()).min(1).required(),
    name_prefix: joi_1.default.string().optional()
});
const cleanupSchema = joi_1.default.object({
    confirm: joi_1.default.boolean().valid(true).required(),
    dry_run: joi_1.default.boolean().default(false)
});
// Batch operation routes
router.post('/media/batch/move-files', (0, validateRequest_1.validateRequest)(moveFilesSchema), BatchOperationsController_1.default.moveFiles);
router.post('/media/batch/delete-files', (0, validateRequest_1.validateRequest)(deleteFilesSchema), BatchOperationsController_1.default.deleteFiles);
router.post('/media/batch/optimize-images', (0, validateRequest_1.validateRequest)(optimizeImagesSchema), BatchOperationsController_1.default.optimizeImages);
router.post('/media/batch/generate-thumbnails', (0, validateRequest_1.validateRequest)(generateThumbnailsSchema), BatchOperationsController_1.default.generateThumbnails);
router.post('/media/batch/duplicate-files', (0, validateRequest_1.validateRequest)(duplicateFilesSchema), BatchOperationsController_1.default.duplicateFiles);
router.post('/media/batch/cleanup-orphaned', (0, validateRequest_1.validateRequest)(cleanupSchema), BatchOperationsController_1.default.cleanupOrphanedFiles);
exports.default = router;
