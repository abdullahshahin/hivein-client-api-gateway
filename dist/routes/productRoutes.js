"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ProductController_1 = __importDefault(require("../controllers/ProductController"));
const validateRequest_1 = require("../middleware/validateRequest");
const ProductValidation_1 = require("../validation/ProductValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/products', ProductController_1.default.getAllProducts);
router.get('/products/search', ProductController_1.default.searchProducts);
router.get('/products/featured', ProductController_1.default.getFeaturedProducts);
router.get('/products/:id', ProductController_1.default.getProductById);
router.post('/products', (0, validateRequest_1.validateRequest)(ProductValidation_1.createProductSchema), ProductController_1.default.createProduct);
router.put('/products/:id', (0, validateRequest_1.validateRequest)(ProductValidation_1.updateProductSchema), ProductController_1.default.updateProduct);
router.delete('/products/:id', ProductController_1.default.deleteProduct);
// Special operations
router.get('/products/sku/:sku', ProductController_1.default.getProductBySku);
router.get('/products/category/:categoryId', ProductController_1.default.getProductsByCategory);
router.get('/products/collection/:collectionId', ProductController_1.default.getProductsByCollection);
router.get('/products/label/:labelId', ProductController_1.default.getProductsByLabel);
router.get('/products/tag/:tagId', ProductController_1.default.getProductsByTag);
// Relationship management
router.put('/products/:id/categories', (0, validateRequest_1.validateRequest)(ProductValidation_1.updateCategoriesSchema), ProductController_1.default.updateProductCategories);
router.put('/products/:id/collections', (0, validateRequest_1.validateRequest)(ProductValidation_1.updateCollectionsSchema), ProductController_1.default.updateProductCollections);
router.put('/products/:id/labels', (0, validateRequest_1.validateRequest)(ProductValidation_1.updateLabelsSchema), ProductController_1.default.updateProductLabels);
router.put('/products/:id/tags', (0, validateRequest_1.validateRequest)(ProductValidation_1.updateTagsSchema), ProductController_1.default.updateProductTags);
// Label management
router.post('/products/:id/labels/:labelId', ProductController_1.default.addLabelToProduct);
router.delete('/products/:id/labels/:labelId', ProductController_1.default.removeLabelFromProduct);
// Tag management
router.post('/products/:id/tags/:tagId', ProductController_1.default.addTagToProduct);
router.delete('/products/:id/tags/:tagId', ProductController_1.default.removeTagFromProduct);
// Stock management
router.put('/products/:id/stock', (0, validateRequest_1.validateRequest)(ProductValidation_1.updateStockSchema), ProductController_1.default.updateProductStock);
exports.default = router;
