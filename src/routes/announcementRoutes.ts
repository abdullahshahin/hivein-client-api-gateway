import { Router } from 'express';
import AnnouncementController from '../controllers/AnnouncementController';
import { validateRequest } from '../middleware/validateRequest';
import { createAnnouncementSchema, updateAnnouncementSchema } from '../validation/AnnouncementValidation';

const router = Router();

// Basic CRUD operations
router.get('/announcements', AnnouncementController.getAllAnnouncements);
router.get('/announcements/search', AnnouncementController.searchAnnouncements);
router.get('/announcements/active', AnnouncementController.getActiveAnnouncements);
router.get('/announcements/:id', AnnouncementController.getAnnouncementById);
router.post('/announcements', validateRequest(createAnnouncementSchema), AnnouncementController.createAnnouncement);
router.put('/announcements/:id', validateRequest(updateAnnouncementSchema), AnnouncementController.updateAnnouncement);
router.delete('/announcements/:id', AnnouncementController.deleteAnnouncement);

export default router;