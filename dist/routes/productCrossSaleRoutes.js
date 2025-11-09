"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ProductCrossSaleController_1 = __importDefault(require("../controllers/ProductCrossSaleController"));
const validateRequest_1 = require("../middleware/validateRequest");
const ProductCrossSaleValidation_1 = require("../validation/ProductCrossSaleValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/product-cross-sales', ProductCrossSaleController_1.default.getAllCrossSales);
router.get('/product-cross-sales/product/:productId', ProductCrossSaleController_1.default.getCrossSalesByProduct);
router.post('/product-cross-sales', (0, validateRequest_1.validateRequest)(ProductCrossSaleValidation_1.createCrossSaleSchema), ProductCrossSaleController_1.default.createCrossSale);
router.put('/product-cross-sales/:fromProductId/:toProductId', (0, validateRequest_1.validateRequest)(ProductCrossSaleValidation_1.updateCrossSaleSchema), ProductCrossSaleController_1.default.updateCrossSale);
router.delete('/product-cross-sales/:fromProductId/:toProductId', ProductCrossSaleController_1.default.deleteCrossSale);
// Bulk operations
router.put('/product-cross-sales/product/:productId', (0, validateRequest_1.validateRequest)(ProductCrossSaleValidation_1.updateProductCrossSalesSchema), ProductCrossSaleController_1.default.updateProductCrossSales);
exports.default = router;
