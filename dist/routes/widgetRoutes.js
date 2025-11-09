"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const WidgetController_1 = __importDefault(require("../controllers/WidgetController"));
const validateRequest_1 = require("../middleware/validateRequest");
const WidgetValidation_1 = require("../validation/WidgetValidation");
const router = (0, express_1.Router)();
router.get('/widgets', WidgetController_1.default.getAllWidgets);
router.get('/widgets/:id', WidgetController_1.default.getWidgetById);
router.post('/widgets', (0, validateRequest_1.validateRequest)(WidgetValidation_1.createWidgetSchema), WidgetController_1.default.createWidget);
router.put('/widgets/:id', (0, validateRequest_1.validateRequest)(WidgetValidation_1.updateWidgetSchema), WidgetController_1.default.updateWidget);
router.delete('/widgets/:id', WidgetController_1.default.deleteWidget);
exports.default = router;
