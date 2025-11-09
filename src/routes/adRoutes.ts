import { Router } from 'express';
import AdController from '../controllers/AdController';
import { validateRequest } from '../middleware/validateRequest';
import { createAdSchema, updateAdSchema } from '../validation/AdValidation';

const router = Router();

// Basic CRUD operations
router.get('/ads', AdController.getAllAds);
router.get('/ads/search', AdController.searchAds);
router.get('/ads/:id', AdController.getAdById);
router.post('/ads', validateRequest(createAdSchema), AdController.createAd);
router.put('/ads/:id', validateRequest(updateAdSchema), AdController.updateAd);
router.delete('/ads/:id', AdController.deleteAd);

// Additional operations
router.get('/ads/key/:key', AdController.getAdByKey);
router.post('/ads/:id/click', AdController.incrementClick);

export default router;