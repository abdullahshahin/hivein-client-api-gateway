import { Router } from 'express';
import SettingController from '../controllers/SettingController';
import { validateRequest } from '../middleware/validateRequest';
import { createSettingSchema, updateSettingSchema } from '../validation/SettingValidation';

const router = Router();

// Basic CRUD operations
router.get('/settings', SettingController.getAllSettings);
router.get('/settings/search', SettingController.searchSettings);
router.get('/settings/:id', SettingController.getSettingById);
router.post('/settings', validateRequest(createSettingSchema), SettingController.createSetting);
router.put('/settings/:id', validateRequest(updateSettingSchema), SettingController.updateSetting);
router.delete('/settings/:id', SettingController.deleteSetting);

// Additional operations
router.get('/settings/key/:key', SettingController.getSettingByKey);

export default router;