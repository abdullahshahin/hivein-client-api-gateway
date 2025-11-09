"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const PostController_1 = __importDefault(require("../controllers/PostController"));
const validateRequest_1 = require("../middleware/validateRequest");
const PostValidation_1 = require("../validation/PostValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/posts', PostController_1.default.getAllPosts);
router.get('/posts/search', PostController_1.default.searchPosts);
router.get('/posts/featured', PostController_1.default.getFeaturedPosts);
router.get('/posts/:id', PostController_1.default.getPostById);
router.post('/posts', (0, validateRequest_1.validateRequest)(PostValidation_1.createPostSchema), PostController_1.default.createPost);
router.put('/posts/:id', (0, validateRequest_1.validateRequest)(PostValidation_1.updatePostSchema), PostController_1.default.updatePost);
router.delete('/posts/:id', PostController_1.default.deletePost);
// Additional operations
router.post('/posts/:id/increment-views', PostController_1.default.incrementViews);
router.put('/posts/:id/tags', (0, validateRequest_1.validateRequest)(PostValidation_1.updatePostTagsSchema), PostController_1.default.updatePostTags);
router.put('/posts/:id/categories', (0, validateRequest_1.validateRequest)(PostValidation_1.updatePostCategoriesSchema), PostController_1.default.updatePostCategories);
exports.default = router;
