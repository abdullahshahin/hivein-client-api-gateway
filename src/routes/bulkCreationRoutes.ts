import { Router } from 'express';
import BulkCreationController from '../controllers/BulkCreationController';
import { validateRequest } from '../middleware/validateRequest';
import { bulkCreationSchema } from '../validation/BulkCreationValidation';

const router = Router();

// Bulk creation route
router.post(
  '/bulk-create',
  validateRequest(bulkCreationSchema),
  BulkCreationController.createBulk
);

export default router;