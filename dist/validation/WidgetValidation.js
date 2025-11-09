"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateWidgetSchema = exports.createWidgetSchema = void 0;
const joi_1 = __importDefault(require("joi"));
exports.createWidgetSchema = joi_1.default.object({
    widget_id: joi_1.default.string().max(120).required(),
    sidebar_id: joi_1.default.string().max(120).required(),
    theme: joi_1.default.string().max(120).required(),
    position: joi_1.default.number().integer().min(0).default(0),
    data: joi_1.default.string().allow(null, '')
});
exports.updateWidgetSchema = joi_1.default.object({
    widget_id: joi_1.default.string().max(120),
    sidebar_id: joi_1.default.string().max(120),
    theme: joi_1.default.string().max(120),
    position: joi_1.default.number().integer().min(0),
    data: joi_1.default.string().allow(null, '')
}).min(1);
