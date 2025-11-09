"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ProductVariationController_1 = __importDefault(require("../controllers/ProductVariationController"));
const validateRequest_1 = require("../middleware/validateRequest");
const ProductVariationValidation_1 = require("../validation/ProductVariationValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/product-variations', ProductVariationController_1.default.getAllVariations);
router.get('/product-variations/product/:productId', ProductVariationController_1.default.getVariationsByProduct);
router.get('/product-variations/:id', ProductVariationController_1.default.getVariationById);
router.post('/product-variations', (0, validateRequest_1.validateRequest)(ProductVariationValidation_1.createVariationSchema), ProductVariationController_1.default.createVariation);
router.put('/product-variations/:id', (0, validateRequest_1.validateRequest)(ProductVariationValidation_1.updateVariationSchema), ProductVariationController_1.default.updateVariation);
router.delete('/product-variations/:id', ProductVariationController_1.default.deleteVariation);
// Special operations
router.put('/product-variations/:id/items', (0, validateRequest_1.validateRequest)(ProductVariationValidation_1.updateVariationItemsSchema), ProductVariationController_1.default.updateVariationItems);
router.put('/product-variations/default/:productId/:variationId', ProductVariationController_1.default.setDefaultVariation);
router.get('/product-variations/default/:productId', ProductVariationController_1.default.getDefaultVariation);
exports.default = router;
