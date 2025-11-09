"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const SimpleSliderController_1 = __importDefault(require("../controllers/SimpleSliderController"));
const SimpleSliderItemController_1 = __importDefault(require("../controllers/SimpleSliderItemController"));
const validateRequest_1 = require("../middleware/validateRequest");
const SimpleSliderValidation_1 = require("../validation/SimpleSliderValidation");
const router = (0, express_1.Router)();
// Slider routes
router.get('/simple-sliders', SimpleSliderController_1.default.getAllSliders);
router.get('/simple-sliders/:id', SimpleSliderController_1.default.getSliderById);
router.get('/simple-sliders/key/:key', SimpleSliderController_1.default.getSliderByKey);
router.post('/simple-sliders', (0, validateRequest_1.validateRequest)(SimpleSliderValidation_1.createSimpleSliderSchema), SimpleSliderController_1.default.createSlider);
router.put('/simple-sliders/:id', (0, validateRequest_1.validateRequest)(SimpleSliderValidation_1.updateSimpleSliderSchema), SimpleSliderController_1.default.updateSlider);
router.delete('/simple-sliders/:id', SimpleSliderController_1.default.deleteSlider);
// Slider item routes
router.get('/simple-slider-items', SimpleSliderItemController_1.default.getAllItems);
router.get('/simple-slider-items/:id', SimpleSliderItemController_1.default.getItemById);
router.get('/simple-slider-items/slider/:sliderId', SimpleSliderItemController_1.default.getItemsBySlider);
router.post('/simple-slider-items', (0, validateRequest_1.validateRequest)(SimpleSliderValidation_1.createSimpleSliderItemSchema), SimpleSliderItemController_1.default.createItem);
router.put('/simple-slider-items/:id', (0, validateRequest_1.validateRequest)(SimpleSliderValidation_1.updateSimpleSliderItemSchema), SimpleSliderItemController_1.default.updateItem);
router.delete('/simple-slider-items/:id', SimpleSliderItemController_1.default.deleteItem);
exports.default = router;
