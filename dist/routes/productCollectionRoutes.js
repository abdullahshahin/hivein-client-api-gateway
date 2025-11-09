"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ProductCollectionController_1 = __importDefault(require("../controllers/ProductCollectionController"));
const validateRequest_1 = require("../middleware/validateRequest");
const ProductCollectionValidation_1 = require("../validation/ProductCollectionValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/product-collections', ProductCollectionController_1.default.getAllCollections);
router.get('/product-collections/search', ProductCollectionController_1.default.searchCollections);
router.get('/product-collections/featured', ProductCollectionController_1.default.getFeaturedCollections);
router.get('/product-collections/:id', ProductCollectionController_1.default.getCollectionById);
router.post('/product-collections', (0, validateRequest_1.validateRequest)(ProductCollectionValidation_1.createProductCollectionSchema), ProductCollectionController_1.default.createCollection);
router.put('/product-collections/:id', (0, validateRequest_1.validateRequest)(ProductCollectionValidation_1.updateProductCollectionSchema), ProductCollectionController_1.default.updateCollection);
router.delete('/product-collections/:id', ProductCollectionController_1.default.deleteCollection);
// Special operations
router.get('/product-collections/slug/:slug', ProductCollectionController_1.default.getCollectionBySlug);
router.get('/product-collections/:id/products', ProductCollectionController_1.default.getCollectionWithProducts);
router.put('/product-collections/:id/products', (0, validateRequest_1.validateRequest)(ProductCollectionValidation_1.updateCollectionProductsSchema), ProductCollectionController_1.default.updateCollectionProducts);
exports.default = router;
