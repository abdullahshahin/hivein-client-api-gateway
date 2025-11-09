"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const BrandController_1 = __importDefault(require("../controllers/BrandController"));
const validateRequest_1 = require("../middleware/validateRequest");
const BrandValidation_1 = require("../validation/BrandValidation");
const router = (0, express_1.Router)();
// Basic CRUD operations
router.get('/brands', BrandController_1.default.getAllBrands);
router.get('/brands/search', BrandController_1.default.searchBrands);
router.get('/brands/featured', BrandController_1.default.getFeaturedBrands);
router.get('/brands/:id', BrandController_1.default.getBrandById);
router.post('/brands', (0, validateRequest_1.validateRequest)(BrandValidation_1.createBrandSchema), BrandController_1.default.createBrand);
router.put('/brands/:id', (0, validateRequest_1.validateRequest)(BrandValidation_1.updateBrandSchema), BrandController_1.default.updateBrand);
router.delete('/brands/:id', BrandController_1.default.deleteBrand);
exports.default = router;
