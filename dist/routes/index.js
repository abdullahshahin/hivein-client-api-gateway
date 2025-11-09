"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const menuRoutes_1 = __importDefault(require("./menuRoutes"));
const categoryRoutes_1 = __importDefault(require("./categoryRoutes"));
const pageRoutes_1 = __importDefault(require("./pageRoutes"));
const slugRoutes_1 = __importDefault(require("./slugRoutes"));
const adRoutes_1 = __importDefault(require("./adRoutes"));
const announcementRoutes_1 = __importDefault(require("./announcementRoutes"));
const brandRoutes_1 = __importDefault(require("./brandRoutes"));
const currencyRoutes_1 = __importDefault(require("./currencyRoutes"));
const productRoutes_1 = __importDefault(require("./productRoutes"));
const productCategoryRoutes_1 = __importDefault(require("./productCategoryRoutes"));
const productCollectionRoutes_1 = __importDefault(require("./productCollectionRoutes"));
const productLabelRoutes_1 = __importDefault(require("./productLabelRoutes"));
const productTagRoutes_1 = __importDefault(require("./productTagRoutes"));
const productCrossSaleRoutes_1 = __importDefault(require("./productCrossSaleRoutes"));
const productVariationRoutes_1 = __importDefault(require("./productVariationRoutes"));
const productOptionRoutes_1 = __importDefault(require("./productOptionRoutes"));
const settingRoutes_1 = __importDefault(require("./settingRoutes"));
const widgetRoutes_1 = __importDefault(require("./widgetRoutes"));
const simpleSliderRoutes_1 = __importDefault(require("./simpleSliderRoutes"));
const faqRoutes_1 = __importDefault(require("./faqRoutes"));
const bulkCreationRoutes_1 = __importDefault(require("./bulkCreationRoutes"));
const languageRoutes_1 = __importDefault(require("./languageRoutes"));
const tagRoutes_1 = __importDefault(require("./tagRoutes"));
const postRoutes_1 = __importDefault(require("./postRoutes"));
const testimonialRoutes_1 = __importDefault(require("./testimonialRoutes"));
const teamRoutes_1 = __importDefault(require("./teamRoutes"));
const mediaFileRoutes_1 = __importDefault(require("./mediaFileRoutes"));
const mediaFolderRoutes_1 = __importDefault(require("./mediaFolderRoutes"));
const mediaSettingRoutes_1 = __importDefault(require("./mediaSettingRoutes"));
const batchOperationsRoutes_1 = __importDefault(require("./batchOperationsRoutes"));
const router = (0, express_1.Router)();
// API version prefix
const API_PREFIX = '/api';
// Mount existing routes
router.use(API_PREFIX, menuRoutes_1.default);
router.use(API_PREFIX, categoryRoutes_1.default);
router.use(API_PREFIX, pageRoutes_1.default);
router.use(API_PREFIX, slugRoutes_1.default);
// Mount additional routes
router.use(API_PREFIX, adRoutes_1.default);
router.use(API_PREFIX, announcementRoutes_1.default);
router.use(API_PREFIX, brandRoutes_1.default);
router.use(API_PREFIX, currencyRoutes_1.default);
// Mount product-related routes
router.use(API_PREFIX, productRoutes_1.default);
router.use(API_PREFIX, productCategoryRoutes_1.default);
router.use(API_PREFIX, productCollectionRoutes_1.default);
router.use(API_PREFIX, productLabelRoutes_1.default);
router.use(API_PREFIX, productTagRoutes_1.default);
router.use(API_PREFIX, productCrossSaleRoutes_1.default);
router.use(API_PREFIX, productVariationRoutes_1.default);
router.use(API_PREFIX, productOptionRoutes_1.default);
// Mount other routes
router.use(API_PREFIX, settingRoutes_1.default);
router.use(API_PREFIX, widgetRoutes_1.default);
router.use(API_PREFIX, simpleSliderRoutes_1.default);
router.use(API_PREFIX, faqRoutes_1.default);
// Mount new routes for additional entities
router.use(API_PREFIX, languageRoutes_1.default);
router.use(API_PREFIX, tagRoutes_1.default);
router.use(API_PREFIX, postRoutes_1.default);
router.use(API_PREFIX, testimonialRoutes_1.default);
router.use(API_PREFIX, teamRoutes_1.default);
router.use(API_PREFIX, mediaFileRoutes_1.default);
router.use(API_PREFIX, mediaFolderRoutes_1.default);
router.use(API_PREFIX, mediaSettingRoutes_1.default);
router.use(API_PREFIX, batchOperationsRoutes_1.default);
// Mount bulk creation routes
router.use(API_PREFIX, bulkCreationRoutes_1.default);
// Health check route
router.get('/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'API is running'
    });
});
exports.default = router;
