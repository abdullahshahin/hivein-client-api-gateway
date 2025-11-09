"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const CategoryController_1 = __importDefault(require("../controllers/CategoryController"));
const validateRequest_1 = require("../middleware/validateRequest");
const CategoryValidation_1 = require("../validation/CategoryValidation");
const router = (0, express_1.Router)();
router.get('/categories', CategoryController_1.default.getAllCategories);
router.get('/categories/hierarchy', CategoryController_1.default.getCategoryHierarchy);
router.get('/categories/search', CategoryController_1.default.searchCategories);
router.get('/categories/:id', CategoryController_1.default.getCategoryById);
router.post('/categories', (0, validateRequest_1.validateRequest)(CategoryValidation_1.createCategorySchema), CategoryController_1.default.createCategory);
router.put('/categories/:id', (0, validateRequest_1.validateRequest)(CategoryValidation_1.updateCategorySchema), CategoryController_1.default.updateCategory);
router.delete('/categories/:id', CategoryController_1.default.deleteCategory);
exports.default = router;
