import { Router } from 'express';
import WidgetController from '../controllers/WidgetController';
import { validateRequest } from '../middleware/validateRequest';
import { createWidgetSchema, updateWidgetSchema } from '../validation/WidgetValidation';

const router = Router();

router.get('/widgets', WidgetController.getAllWidgets);
router.get('/widgets/:id', WidgetController.getWidgetById);
router.post('/widgets', validateRequest(createWidgetSchema), WidgetController.createWidget);
router.put('/widgets/:id', validateRequest(updateWidgetSchema), WidgetController.updateWidget);
router.delete('/widgets/:id', WidgetController.deleteWidget);

export default router;