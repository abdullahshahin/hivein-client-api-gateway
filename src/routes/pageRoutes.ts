import { Router } from 'express';
import PageController from '../controllers/PageController';
import { validateRequest } from '../middleware/validateRequest';
import { 
  createPageSchema, 
  updatePageSchema, 
  validateShortcodeSchema, 
  convertShortcodeSchema 
} from '../validation/pageValidation';

const router = Router();

router.get('/pages', PageController.getAllPages);
router.get('/pages/search', PageController.searchPages);
router.get('/pages/:id', PageController.getPageById);
router.post('/pages', validateRequest(createPageSchema), PageController.createPage);
router.put('/pages/:id', validateRequest(updatePageSchema), PageController.updatePage);
router.delete('/pages/:id', PageController.deletePage);

router.get('/shortcodes/search', PageController.searchPagesByShortcode);
router.get('/shortcodes/used', PageController.getUsedShortcodes);
router.post('/shortcodes/validate', validateRequest(validateShortcodeSchema), PageController.validateShortcodes);
router.post('/shortcodes/convert', validateRequest(convertShortcodeSchema), PageController.convertShortcodes);

export default router;