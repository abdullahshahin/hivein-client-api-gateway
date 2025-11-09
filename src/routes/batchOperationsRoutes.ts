import express from 'express';
import BatchOperationsController from '../controllers/BatchOperationsController';
import { validateRequest } from '../middleware/validateRequest';
import Joi from 'joi';

const router = express.Router();

// Validation schemas
const moveFilesSchema = Joi.object({
  file_ids: Joi.array().items(Joi.number().integer().positive()).min(1).required(),
  folder_id: Joi.number().integer().min(0).required()
});

const deleteFilesSchema = Joi.object({
  file_ids: Joi.array().items(Joi.number().integer().positive()).min(1).required(),
  confirm: Joi.boolean().valid(true).required()
});

const optimizeImagesSchema = Joi.object({
  file_ids: Joi.array().items(Joi.number().integer().positive()).min(1).required(),
  quality: Joi.number().integer().min(1).max(100).default(85),
  format: Joi.string().valid('jpeg', 'png', 'webp').default('jpeg'),
  progressive: Joi.boolean().default(true)
});

const generateThumbnailsSchema = Joi.object({
  file_ids: Joi.array().items(Joi.number().integer().positive()).min(1).required(),
  sizes: Joi.array().items(
    Joi.object({
      width: Joi.number().integer().positive().required(),
      height: Joi.number().integer().positive().required(),
      suffix: Joi.string().required()
    })
  ).optional()
});

const duplicateFilesSchema = Joi.object({
  file_ids: Joi.array().items(Joi.number().integer().positive()).min(1).required(),
  name_prefix: Joi.string().optional()
});

const cleanupSchema = Joi.object({
  confirm: Joi.boolean().valid(true).required(),
  dry_run: Joi.boolean().default(false)
});

// Batch operation routes
router.post('/media/batch/move-files', validateRequest(moveFilesSchema), BatchOperationsController.moveFiles);
router.post('/media/batch/delete-files', validateRequest(deleteFilesSchema), BatchOperationsController.deleteFiles);
router.post('/media/batch/optimize-images', validateRequest(optimizeImagesSchema), BatchOperationsController.optimizeImages);
router.post('/media/batch/generate-thumbnails', validateRequest(generateThumbnailsSchema), BatchOperationsController.generateThumbnails);
router.post('/media/batch/duplicate-files', validateRequest(duplicateFilesSchema), BatchOperationsController.duplicateFiles);
router.post('/media/batch/cleanup-orphaned', validateRequest(cleanupSchema), BatchOperationsController.cleanupOrphanedFiles);

export default router;