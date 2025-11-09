"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSimpleSliderItemSchema = exports.createSimpleSliderItemSchema = exports.updateSimpleSliderSchema = exports.createSimpleSliderSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.createSimpleSliderSchema = joi_1.default.object({
    name: joi_1.default.string().max(120).required(),
    key: joi_1.default.string().max(120).required(),
    description: joi_1.default.string().max(255).allow(null, ''),
    status: joi_1.default.string().max(60).default('published')
});
exports.updateSimpleSliderSchema = joi_1.default.object({
    name: joi_1.default.string().max(120),
    key: joi_1.default.string().max(120),
    description: joi_1.default.string().max(255).allow(null, ''),
    status: joi_1.default.string().max(60)
}).min(1);
exports.createSimpleSliderItemSchema = joi_1.default.object({
    simple_slider_id: joi_1.default.number().integer().positive().required(),
    title: joi_1.default.string().max(255).allow(null, ''),
    image: joi_1.default.string().max(255).required(),
    link: joi_1.default.string().max(255).allow(null, ''),
    description: joi_1.default.string().allow(null, ''),
    order: joi_1.default.number().integer().min(0).default(0)
});
exports.updateSimpleSliderItemSchema = joi_1.default.object({
    simple_slider_id: joi_1.default.number().integer().positive(),
    title: joi_1.default.string().max(255).allow(null, ''),
    image: joi_1.default.string().max(255),
    link: joi_1.default.string().max(255).allow(null, ''),
    description: joi_1.default.string().allow(null, ''),
    order: joi_1.default.number().integer().min(0)
}).min(1);
