"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ProductLabelController_1 = __importDefault(require("../controllers/ProductLabelController"));
const validateRequest_1 = require("../middleware/validateRequest");
const ProductLabelValidation_1 = require("../validation/ProductLabelValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/product-labels', ProductLabelController_1.default.getAllLabels);
router.get('/product-labels/search', ProductLabelController_1.default.searchLabels);
router.get('/product-labels/:id', ProductLabelController_1.default.getLabelById);
router.post('/product-labels', (0, validateRequest_1.validateRequest)(ProductLabelValidation_1.createProductLabelSchema), ProductLabelController_1.default.createLabel);
router.put('/product-labels/:id', (0, validateRequest_1.validateRequest)(ProductLabelValidation_1.updateProductLabelSchema), ProductLabelController_1.default.updateLabel);
router.delete('/product-labels/:id', ProductLabelController_1.default.deleteLabel);
// Special operations
router.get('/product-labels/:id/products', ProductLabelController_1.default.getLabelWithProducts);
router.put('/product-labels/:id/products', (0, validateRequest_1.validateRequest)(ProductLabelValidation_1.updateLabelProductsSchema), ProductLabelController_1.default.updateLabelProducts);
exports.default = router;
