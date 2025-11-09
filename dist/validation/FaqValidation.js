"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateFaqSchema = exports.createFaqSchema = exports.updateFaqCategorySchema = exports.createFaqCategorySchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.createFaqCategorySchema = joi_1.default.object({
    name: joi_1.default.string().max(120).required(),
    order: joi_1.default.number().integer().min(0).default(0),
    status: joi_1.default.string().max(60).default('published'),
    description: joi_1.default.string().max(300).allow(null, '')
});
exports.updateFaqCategorySchema = joi_1.default.object({
    name: joi_1.default.string().max(120),
    order: joi_1.default.number().integer().min(0),
    status: joi_1.default.string().max(60),
    description: joi_1.default.string().max(300).allow(null, '')
}).min(1);
exports.createFaqSchema = joi_1.default.object({
    question: joi_1.default.string().required(),
    answer: joi_1.default.string().required(),
    category_id: joi_1.default.number().integer().positive().required(),
    status: joi_1.default.string().max(60).default('published')
});
exports.updateFaqSchema = joi_1.default.object({
    question: joi_1.default.string(),
    answer: joi_1.default.string(),
    category_id: joi_1.default.number().integer().positive(),
    status: joi_1.default.string().max(60)
}).min(1);
