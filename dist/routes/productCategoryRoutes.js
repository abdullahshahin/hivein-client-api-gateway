"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ProductCategoryController_1 = __importDefault(require("../controllers/ProductCategoryController"));
const validateRequest_1 = require("../middleware/validateRequest");
const ProductCategoryValidation_1 = require("../validation/ProductCategoryValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/product-categories', ProductCategoryController_1.default.getAllCategories);
router.get('/product-categories/search', ProductCategoryController_1.default.searchCategories);
router.get('/product-categories/hierarchy', ProductCategoryController_1.default.getCategoryHierarchy);
router.get('/product-categories/featured', ProductCategoryController_1.default.getFeaturedCategories);
router.get('/product-categories/root', ProductCategoryController_1.default.getRootCategories);
router.get('/product-categories/:id', ProductCategoryController_1.default.getCategoryById);
router.post('/product-categories', (0, validateRequest_1.validateRequest)(ProductCategoryValidation_1.createProductCategorySchema), ProductCategoryController_1.default.createCategory);
router.put('/product-categories/:id', (0, validateRequest_1.validateRequest)(ProductCategoryValidation_1.updateProductCategorySchema), ProductCategoryController_1.default.updateCategory);
router.delete('/product-categories/:id', ProductCategoryController_1.default.deleteCategory);
// Special operations
router.get('/product-categories/:id/products', ProductCategoryController_1.default.getCategoryWithProducts);
router.get('/product-categories/:id/children', ProductCategoryController_1.default.getCategoryChildren);
router.put('/product-categories/positions', (0, validateRequest_1.validateRequest)(ProductCategoryValidation_1.updatePositionsSchema), ProductCategoryController_1.default.updateCategoryPositions);
exports.default = router;
