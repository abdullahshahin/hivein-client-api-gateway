"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const SlugController_1 = __importDefault(require("../controllers/SlugController"));
const validateRequest_1 = require("../middleware/validateRequest");
const SlugValidation_1 = require("../validation/SlugValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/slugs', SlugController_1.default.getAllSlugs);
router.get('/slugs/search', SlugController_1.default.searchSlugs);
router.get('/slugs/:id', SlugController_1.default.getSlugById);
router.post('/slugs', (0, validateRequest_1.validateRequest)(SlugValidation_1.createSlugSchema), SlugController_1.default.createSlug);
router.put('/slugs/:id', (0, validateRequest_1.validateRequest)(SlugValidation_1.updateSlugSchema), SlugController_1.default.updateSlug);
router.delete('/slugs/:id', SlugController_1.default.deleteSlug);
// Additional operations
router.get('/slugs/key/:key', SlugController_1.default.getSlugByKey);
router.get('/slugs/reference', SlugController_1.default.getSlugByReference);
router.delete('/slugs/reference', SlugController_1.default.deleteSlugsByReference);
exports.default = router;
