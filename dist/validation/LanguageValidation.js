"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateLanguageSchema = exports.createLanguageSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Schema for creating a language
exports.createLanguageSchema = joi_1.default.object({
    lang_name: joi_1.default.string().max(120).required(),
    lang_locale: joi_1.default.string().max(20).required(),
    lang_code: joi_1.default.string().max(20).required(),
    lang_flag: joi_1.default.string().max(20).allow(null),
    lang_is_default: joi_1.default.number().integer().valid(0, 1).default(0),
    lang_order: joi_1.default.number().integer().min(0).default(0),
    lang_is_rtl: joi_1.default.number().integer().valid(0, 1).default(0)
});
// Schema for updating a language
exports.updateLanguageSchema = joi_1.default.object({
    lang_name: joi_1.default.string().max(120),
    lang_locale: joi_1.default.string().max(20),
    lang_code: joi_1.default.string().max(20),
    lang_flag: joi_1.default.string().max(20).allow(null),
    lang_is_default: joi_1.default.number().integer().valid(0, 1),
    lang_order: joi_1.default.number().integer().min(0),
    lang_is_rtl: joi_1.default.number().integer().valid(0, 1)
}).min(1); // At least one field must be provided
