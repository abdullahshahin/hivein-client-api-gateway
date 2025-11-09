"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const TestimonialController_1 = __importDefault(require("../controllers/TestimonialController"));
const validateRequest_1 = require("../middleware/validateRequest");
const TestimonialValidation_1 = require("../validation/TestimonialValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/testimonials', TestimonialController_1.default.getAllTestimonials);
router.get('/testimonials/search', TestimonialController_1.default.searchTestimonials);
router.get('/testimonials/published', TestimonialController_1.default.getPublishedTestimonials);
router.get('/testimonials/:id', TestimonialController_1.default.getTestimonialById);
router.post('/testimonials', (0, validateRequest_1.validateRequest)(TestimonialValidation_1.createTestimonialSchema), TestimonialController_1.default.createTestimonial);
router.put('/testimonials/:id', (0, validateRequest_1.validateRequest)(TestimonialValidation_1.updateTestimonialSchema), TestimonialController_1.default.updateTestimonial);
router.delete('/testimonials/:id', TestimonialController_1.default.deleteTestimonial);
exports.default = router;
