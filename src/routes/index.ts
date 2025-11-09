import { Router } from 'express';
import menuRoutes from './menuRoutes';
import categoryRoutes from './categoryRoutes';
import pageRoutes from './pageRoutes';
import slugRoutes from './slugRoutes';
import adRoutes from './adRoutes';
import announcementRoutes from './announcementRoutes';
import brandRoutes from './brandRoutes';
import currencyRoutes from './currencyRoutes';
import productRoutes from './productRoutes';
import productCategoryRoutes from './productCategoryRoutes';
import productCollectionRoutes from './productCollectionRoutes';
import productLabelRoutes from './productLabelRoutes';
import productTagRoutes from './productTagRoutes';
import productCrossSaleRoutes from './productCrossSaleRoutes';
import productVariationRoutes from './productVariationRoutes';
import productOptionRoutes from './productOptionRoutes';
import settingRoutes from './settingRoutes';
import widgetRoutes from './widgetRoutes';
import simpleSliderRoutes from './simpleSliderRoutes';
import faqRoutes from './faqRoutes';
import bulkCreationRoutes from './bulkCreationRoutes';
import languageRoutes from './languageRoutes';
import tagRoutes from './tagRoutes';
import postRoutes from './postRoutes';
import testimonialRoutes from './testimonialRoutes';
import teamRoutes from './teamRoutes';
import mediaFileRoutes from './mediaFileRoutes';
import mediaFolderRoutes from './mediaFolderRoutes';
import mediaSettingRoutes from './mediaSettingRoutes';
import batchOperationsRoutes from './batchOperationsRoutes';

const router = Router();

// API version prefix
const API_PREFIX = '/api';

// Mount existing routes
router.use(API_PREFIX, menuRoutes);
router.use(API_PREFIX, categoryRoutes);
router.use(API_PREFIX, pageRoutes);
router.use(API_PREFIX, slugRoutes);

// Mount additional routes
router.use(API_PREFIX, adRoutes);
router.use(API_PREFIX, announcementRoutes);
router.use(API_PREFIX, brandRoutes);
router.use(API_PREFIX, currencyRoutes);

// Mount product-related routes
router.use(API_PREFIX, productRoutes);
router.use(API_PREFIX, productCategoryRoutes);
router.use(API_PREFIX, productCollectionRoutes);
router.use(API_PREFIX, productLabelRoutes);
router.use(API_PREFIX, productTagRoutes);
router.use(API_PREFIX, productCrossSaleRoutes);
router.use(API_PREFIX, productVariationRoutes);
router.use(API_PREFIX, productOptionRoutes);

// Mount other routes
router.use(API_PREFIX, settingRoutes);
router.use(API_PREFIX, widgetRoutes);
router.use(API_PREFIX, simpleSliderRoutes);
router.use(API_PREFIX, faqRoutes);

// Mount new routes for additional entities
router.use(API_PREFIX, languageRoutes);
router.use(API_PREFIX, tagRoutes);
router.use(API_PREFIX, postRoutes);
router.use(API_PREFIX, testimonialRoutes);
router.use(API_PREFIX, teamRoutes);

router.use(API_PREFIX, mediaFileRoutes);
router.use(API_PREFIX, mediaFolderRoutes);
router.use(API_PREFIX, mediaSettingRoutes);
router.use(API_PREFIX, batchOperationsRoutes);
// Mount bulk creation routes
router.use(API_PREFIX, bulkCreationRoutes);

// Health check route
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'API is running'
  });
});

export default router;