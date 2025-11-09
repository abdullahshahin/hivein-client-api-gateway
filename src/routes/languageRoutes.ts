import { Router } from 'express';
import LanguageController from '../controllers/LanguageController';
import { validateRequest } from '../middleware/validateRequest';
import { createLanguageSchema, updateLanguageSchema } from '../validation/LanguageValidation';

const router = Router();

// Basic CRUD operations
router.get('/languages', LanguageController.getAllLanguages);
router.get('/languages/:id', LanguageController.getLanguageById);
router.post('/languages', validateRequest(createLanguageSchema), LanguageController.createLanguage);
router.put('/languages/:id', validateRequest(updateLanguageSchema), LanguageController.updateLanguage);
router.delete('/languages/:id', LanguageController.deleteLanguage);

// Additional operations
router.get('/languages/default', LanguageController.getDefaultLanguage);
router.get('/languages/locale/:locale', LanguageController.getLanguageByLocale);
router.put('/languages/:id/set-default', LanguageController.setDefaultLanguage);

export default router;