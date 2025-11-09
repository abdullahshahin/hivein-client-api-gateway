"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const ProductTagController_1 = __importDefault(require("../controllers/ProductTagController"));
const validateRequest_1 = require("../middleware/validateRequest");
const ProductTagValidation_1 = require("../validation/ProductTagValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/product-tags', ProductTagController_1.default.getAllTags);
router.get('/product-tags/search', ProductTagController_1.default.searchTags);
router.get('/product-tags/:id', ProductTagController_1.default.getTagById);
router.post('/product-tags', (0, validateRequest_1.validateRequest)(ProductTagValidation_1.createProductTagSchema), ProductTagController_1.default.createTag);
router.put('/product-tags/:id', (0, validateRequest_1.validateRequest)(ProductTagValidation_1.updateProductTagSchema), ProductTagController_1.default.updateTag);
router.delete('/product-tags/:id', ProductTagController_1.default.deleteTag);
// Special operations
router.get('/product-tags/:id/products', ProductTagController_1.default.getTagWithProducts);
router.put('/product-tags/:id/products', (0, validateRequest_1.validateRequest)(ProductTagValidation_1.updateTagProductsSchema), ProductTagController_1.default.updateTagProducts);
exports.default = router;
