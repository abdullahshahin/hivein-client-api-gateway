import { Router } from 'express';
import BrandController from '../controllers/BrandController';
import { validateRequest } from '../middleware/validateRequest';
import { createBrandSchema, updateBrandSchema } from '../validation/BrandValidation';

const router = Router();

// Basic CRUD operations
router.get('/brands', BrandController.getAllBrands);
router.get('/brands/search', BrandController.searchBrands);
router.get('/brands/featured', BrandController.getFeaturedBrands);
router.get('/brands/:id', BrandController.getBrandById);
router.post('/brands', validateRequest(createBrandSchema), BrandController.createBrand);
router.put('/brands/:id', validateRequest(updateBrandSchema), BrandController.updateBrand);
router.delete('/brands/:id', BrandController.deleteBrand);

export default router;