"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const TagController_1 = __importDefault(require("../controllers/TagController"));
const validateRequest_1 = require("../middleware/validateRequest");
const TagValidation_1 = require("../validation/TagValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/tags', TagController_1.default.getAllTags);
router.get('/tags/search', TagController_1.default.searchTags);
router.get('/tags/:id', TagController_1.default.getTagById);
router.post('/tags', (0, validateRequest_1.validateRequest)(TagValidation_1.createTagSchema), TagController_1.default.createTag);
router.put('/tags/:id', (0, validateRequest_1.validateRequest)(TagValidation_1.updateTagSchema), TagController_1.default.updateTag);
router.delete('/tags/:id', TagController_1.default.deleteTag);
// Additional operations
router.get('/tags/:id/posts', TagController_1.default.getTagWithPosts);
exports.default = router;
