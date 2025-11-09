import { Router } from 'express';
import MenuController from '../controllers/MenuController';
import MenuNodeController from '../controllers/MenuNodeController';
import { validateRequest } from '../middleware/validateRequest';
import { 
  createMenuSchema, 
  updateMenuSchema, 
  createMenuNodeSchema, 
  updateMenuNodeSchema,
  updatePositionsSchema
} from '../validation/MenuValidation';

const router = Router();

// Menu routes
router.get('/menus', MenuController.getAllMenus);
router.get('/menus/search', MenuController.searchMenus);
router.get('/menus/:id', MenuController.getMenuById);
router.get('/menus/slug/:slug', MenuController.getMenuBySlug);
router.post('/menus', validateRequest(createMenuSchema), MenuController.createMenu);
router.put('/menus/:id', validateRequest(updateMenuSchema), MenuController.updateMenu);
router.delete('/menus/:id', MenuController.deleteMenu);

// Menu Node routes
router.get('/menu-nodes/menu/:menuId', MenuNodeController.getNodesByMenuId);
router.get('/menu-nodes/:id', MenuNodeController.getNodeById);
router.post('/menu-nodes', validateRequest(createMenuNodeSchema), MenuNodeController.createNode);
router.put('/menu-nodes/:id', validateRequest(updateMenuNodeSchema), MenuNodeController.updateNode);
router.delete('/menu-nodes/:id', MenuNodeController.deleteNode);
router.put('/menu-nodes/positions', validateRequest(updatePositionsSchema), MenuNodeController.updatePositions);

export default router;