"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ProductOptionController_1 = __importDefault(require("../controllers/ProductOptionController"));
const validateRequest_1 = require("../middleware/validateRequest");
const ProductOptionValidation_1 = require("../validation/ProductOptionValidation");
const router = (0, express_1.Router)();
// Product Option CRUD operations
router.get('/product-options', ProductOptionController_1.default.getAllOptions);
router.get('/product-options/product/:productId', ProductOptionController_1.default.getOptionsByProduct);
router.get('/product-options/:id', ProductOptionController_1.default.getOptionById);
router.post('/product-options', (0, validateRequest_1.validateRequest)(ProductOptionValidation_1.createOptionSchema), ProductOptionController_1.default.createOption);
router.put('/product-options/:id', (0, validateRequest_1.validateRequest)(ProductOptionValidation_1.updateOptionSchema), ProductOptionController_1.default.updateOption);
router.delete('/product-options/:id', ProductOptionController_1.default.deleteOption);
// Product Option Value CRUD operations
router.get('/product-option-values/:id', ProductOptionController_1.default.getOptionValueById);
router.post('/product-option-values', (0, validateRequest_1.validateRequest)(ProductOptionValidation_1.createOptionValueSchema), ProductOptionController_1.default.createOptionValue);
router.put('/product-option-values/:id', (0, validateRequest_1.validateRequest)(ProductOptionValidation_1.updateOptionValueSchema), ProductOptionController_1.default.updateOptionValue);
router.delete('/product-option-values/:id', ProductOptionController_1.default.deleteOptionValue);
exports.default = router;
