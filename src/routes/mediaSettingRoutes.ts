import express from 'express';
import MediaSettingController from '../controllers/MediaSettingController';
import { validateRequest } from '../middleware/validateRequest';
import { 
  createMediaSettingSchema, 
  updateMediaSettingSchema,
  bulkUpdateMediaSettingSchema,
  searchQuerySchema
} from '../validation/MediaValidation';

const router = express.Router();

// Get all media settings with optional filtering and pagination
router.get('/media/settings', MediaSettingController.getAllSettings);

// Search media settings
router.get('/media/settings/search', validateRequest(searchQuerySchema, 'query'), MediaSettingController.searchSettings);

// Get media settings by media ID
router.get('/media/settings/media/:mediaId', MediaSettingController.getSettingsByMedia);

// Get media settings by user ID
router.get('/media/settings/user/:userId', MediaSettingController.getSettingsByUser);

// Get media setting by key
router.get('/media/settings/key/:key', MediaSettingController.getSettingByKey);

// Update or create media setting by key
router.put('/media/settings/key/:key', validateRequest(bulkUpdateMediaSettingSchema), MediaSettingController.updateSettingByKey);

// Delete media setting by key
router.delete('/media/settings/key/:key', MediaSettingController.deleteSettingByKey);

// Get media setting by ID
router.get('/media/settings/:id', MediaSettingController.getSettingById);

// Create new media setting
router.post('/media/settings', validateRequest(createMediaSettingSchema), MediaSettingController.createSetting);

// Update media setting
router.put('/media/settings/:id', validateRequest(updateMediaSettingSchema), MediaSettingController.updateSetting);

// Delete media setting
router.delete('/media/settings/:id', MediaSettingController.deleteSetting);

export default router;