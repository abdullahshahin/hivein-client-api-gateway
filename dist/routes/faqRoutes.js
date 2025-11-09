"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const FaqController_1 = __importDefault(require("../controllers/FaqController"));
const FaqCategoryController_1 = __importDefault(require("../controllers/FaqCategoryController"));
const validateRequest_1 = require("../middleware/validateRequest");
const FaqValidation_1 = require("../validation/FaqValidation");
const router = (0, express_1.Router)();
// FAQ Category routes
router.get('/faq-categories', FaqCategoryController_1.default.getAllCategories);
router.get('/faq-categories/:id', FaqCategoryController_1.default.getCategoryById);
router.get('/faq-categories/:id/faqs', FaqCategoryController_1.default.getCategoryWithFaqs);
router.post('/faq-categories', (0, validateRequest_1.validateRequest)(FaqValidation_1.createFaqCategorySchema), FaqCategoryController_1.default.createCategory);
router.put('/faq-categories/:id', (0, validateRequest_1.validateRequest)(FaqValidation_1.updateFaqCategorySchema), FaqCategoryController_1.default.updateCategory);
router.delete('/faq-categories/:id', FaqCategoryController_1.default.deleteCategory);
// FAQ routes
router.get('/faqs', FaqController_1.default.getAllFaqs);
router.get('/faqs/search', FaqController_1.default.searchFaqs);
router.get('/faqs/:id', FaqController_1.default.getFaqById);
router.get('/faqs/category/:categoryId', FaqController_1.default.getFaqsByCategory);
router.post('/faqs', (0, validateRequest_1.validateRequest)(FaqValidation_1.createFaqSchema), FaqController_1.default.createFaq);
router.put('/faqs/:id', (0, validateRequest_1.validateRequest)(FaqValidation_1.updateFaqSchema), FaqController_1.default.updateFaq);
router.delete('/faqs/:id', FaqController_1.default.deleteFaq);
exports.default = router;
