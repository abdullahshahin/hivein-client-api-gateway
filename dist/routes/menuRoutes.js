"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const MenuController_1 = __importDefault(require("../controllers/MenuController"));
const MenuNodeController_1 = __importDefault(require("../controllers/MenuNodeController"));
const validateRequest_1 = require("../middleware/validateRequest");
const MenuValidation_1 = require("../validation/MenuValidation");
const router = (0, express_1.Router)();
// Menu routes
router.get('/menus', MenuController_1.default.getAllMenus);
router.get('/menus/search', MenuController_1.default.searchMenus);
router.get('/menus/:id', MenuController_1.default.getMenuById);
router.get('/menus/slug/:slug', MenuController_1.default.getMenuBySlug);
router.post('/menus', (0, validateRequest_1.validateRequest)(MenuValidation_1.createMenuSchema), MenuController_1.default.createMenu);
router.put('/menus/:id', (0, validateRequest_1.validateRequest)(MenuValidation_1.updateMenuSchema), MenuController_1.default.updateMenu);
router.delete('/menus/:id', MenuController_1.default.deleteMenu);
// Menu Node routes
router.get('/menu-nodes/menu/:menuId', MenuNodeController_1.default.getNodesByMenuId);
router.get('/menu-nodes/:id', MenuNodeController_1.default.getNodeById);
router.post('/menu-nodes', (0, validateRequest_1.validateRequest)(MenuValidation_1.createMenuNodeSchema), MenuNodeController_1.default.createNode);
router.put('/menu-nodes/:id', (0, validateRequest_1.validateRequest)(MenuValidation_1.updateMenuNodeSchema), MenuNodeController_1.default.updateNode);
router.delete('/menu-nodes/:id', MenuNodeController_1.default.deleteNode);
router.put('/menu-nodes/positions', (0, validateRequest_1.validateRequest)(MenuValidation_1.updatePositionsSchema), MenuNodeController_1.default.updatePositions);
exports.default = router;
