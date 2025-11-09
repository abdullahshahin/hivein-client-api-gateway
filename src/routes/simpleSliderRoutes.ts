import { Router } from 'express';
import SimpleSliderController from '../controllers/SimpleSliderController';
import SimpleSliderItemController from '../controllers/SimpleSliderItemController';
import { validateRequest } from '../middleware/validateRequest';
import { createSimpleSliderSchema, updateSimpleSliderSchema, createSimpleSliderItemSchema, updateSimpleSliderItemSchema } from '../validation/SimpleSliderValidation';

const router = Router();

// Slider routes
router.get('/simple-sliders', SimpleSliderController.getAllSliders);
router.get('/simple-sliders/:id', SimpleSliderController.getSliderById);
router.get('/simple-sliders/key/:key', SimpleSliderController.getSliderByKey);
router.post('/simple-sliders', validateRequest(createSimpleSliderSchema), SimpleSliderController.createSlider);
router.put('/simple-sliders/:id', validateRequest(updateSimpleSliderSchema), SimpleSliderController.updateSlider);
router.delete('/simple-sliders/:id', SimpleSliderController.deleteSlider);

// Slider item routes
router.get('/simple-slider-items', SimpleSliderItemController.getAllItems);
router.get('/simple-slider-items/:id', SimpleSliderItemController.getItemById);
router.get('/simple-slider-items/slider/:sliderId', SimpleSliderItemController.getItemsBySlider);
router.post('/simple-slider-items', validateRequest(createSimpleSliderItemSchema), SimpleSliderItemController.createItem);
router.put('/simple-slider-items/:id', validateRequest(updateSimpleSliderItemSchema), SimpleSliderItemController.updateItem);
router.delete('/simple-slider-items/:id', SimpleSliderItemController.deleteItem);

export default router;