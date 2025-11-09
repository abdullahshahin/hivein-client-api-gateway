import Joi from 'joi';

// Import all create validation schemas
import { createAdSchema } from './AdValidation';
import { createAnnouncementSchema } from './AnnouncementValidation';
import { createBrandSchema } from './BrandValidation';
import { createCategorySchema } from './CategoryValidation';
import { createCurrencySchema } from './CurrencyValidation';
import { createFaqCategorySchema, createFaqSchema } from './FaqValidation';
import { createLanguageSchema } from './LanguageValidation';
import { createMenuSchema, createMenuNodeSchema } from './MenuValidation';
import { createPageSchema } from './pageValidation';
import { createPostSchema } from './PostValidation';
import { createProductCategorySchema } from './ProductCategoryValidation';
import { createProductCollectionSchema } from './ProductCollectionValidation';
import { createCrossSaleSchema } from './ProductCrossSaleValidation';
import { createProductLabelSchema } from './ProductLabelValidation';
import { createOptionSchema } from './ProductOptionValidation';
import { createProductTagSchema } from './ProductTagValidation';
import { createProductSchema } from './ProductValidation';
import { createVariationSchema } from './ProductVariationValidation';
import { createSettingSchema } from './SettingValidation';
import { createSimpleSliderSchema, createSimpleSliderItemSchema } from './SimpleSliderValidation';
import { createSlugSchema } from './SlugValidation';
import { createTagSchema } from './TagValidation';
import { createTeamSchema } from './TeamValidation';
import { createTestimonialSchema } from './TestimonialValidation';
import { createWidgetSchema } from './WidgetValidation';

// Reference schema for entity references
const entityReferenceSchema = Joi.object({
  ref_type: Joi.string().required(),
  ref_key: Joi.string().required()
});

// Language schema with ref_key - extends createLanguageSchema
const languageWithRefSchema = createLanguageSchema.keys({
  ref_key: Joi.string().optional()
});

// Tag schema with ref_key and entity references - extends createTagSchema
const tagWithRefSchema = createTagSchema.keys({
  ref_key: Joi.string().optional(),
  author_id: Joi.alternatives().try(
    Joi.number().integer().positive().allow(null),
    entityReferenceSchema
  )
});

// Post schema with ref_key and entity references - extends createPostSchema
const postWithRefSchema = createPostSchema.keys({
  ref_key: Joi.string().optional(),
  author_id: Joi.alternatives().try(
    Joi.number().integer().positive().allow(null),
    entityReferenceSchema
  ),
  tag_ids: Joi.array().items(Joi.alternatives().try(
    Joi.number().integer().positive(),
    entityReferenceSchema
  )),
  category_ids: Joi.array().items(Joi.alternatives().try(
    Joi.number().integer().positive(),
    entityReferenceSchema
  )),
  image: Joi.alternatives().try(
    Joi.string(),
    entityReferenceSchema
  )
});

// Testimonial schema with ref_key - extends createTestimonialSchema
const testimonialWithRefSchema = createTestimonialSchema.keys({
  ref_key: Joi.string().optional()
});

// Team schema with ref_key - extends createTeamSchema
const teamWithRefSchema = createTeamSchema.keys({
  ref_key: Joi.string().optional()
});

// Currency schema with ref_key - extends createCurrencySchema
const currencyWithRefSchema = createCurrencySchema.keys({
  ref_key: Joi.string().optional()
});

// Brand schema with ref_key - extends createBrandSchema but allows 'pending' status
const brandWithRefSchema = createBrandSchema.keys({
  ref_key: Joi.string().optional(),
  logo: Joi.alternatives().try(
    Joi.string(),
    entityReferenceSchema
  ),
  status: Joi.string().max(60).valid('published', 'draft', 'pending').default('published')
});

// Setting schema with ref_key - extends createSettingSchema
const settingWithRefSchema = createSettingSchema.keys({
  ref_key: Joi.string().optional(),
  value: Joi.any()
});

// FAQ Category schema with ref_key - extends createFaqCategorySchema
const faqCategoryWithRefSchema = createFaqCategorySchema.keys({
  ref_key: Joi.string().optional()
});

// Product Category schema with ref_key and entity references
const productCategoryWithRefSchema = createProductCategorySchema.keys({
  ref_key: Joi.string().optional(),
  parent_id: Joi.alternatives().try(
    Joi.number().integer().min(0).default(0),
    entityReferenceSchema
  ),
  image: Joi.alternatives().try(
    Joi.string(),
    entityReferenceSchema
  )
});

// Menu schema with ref_key - extends createMenuSchema
const menuWithRefSchema = createMenuSchema.keys({
  ref_key: Joi.string().optional()
});

// Category schema with ref_key and entity references
const categoryWithRefSchema = createCategorySchema.keys({
  ref_key: Joi.string().optional(),
  parent_id: Joi.alternatives().try(
    Joi.number().integer().min(0).default(0),
    entityReferenceSchema
  ),
  author_id: Joi.alternatives().try(
    Joi.number().integer().positive().allow(null),
    entityReferenceSchema
  )
});

// Page schema with ref_key and entity references
const pageWithRefSchema = createPageSchema.keys({
  ref_key: Joi.string().optional(),
  user_id: Joi.alternatives().try(
    Joi.number().integer().positive().allow(null),
    entityReferenceSchema
  ),
  image: Joi.alternatives().try(
    Joi.string(),
    entityReferenceSchema
  )
});

// Ad schema with ref_key - extends createAdSchema but allows 'pending' status
const adWithRefSchema = createAdSchema.keys({
  ref_key: Joi.string().optional(),
  image: Joi.alternatives().try(
    Joi.string(),
    entityReferenceSchema
  ),
  status: Joi.string().max(60).valid('published', 'draft', 'pending').default('published'),
  open_in_new_tab: Joi.number().integer().valid(0, 1).default(1)
});

// Product schema with ref_key and entity references
const productWithRefSchema = createProductSchema.keys({
  ref_key: Joi.string().optional(),
  brand_id: Joi.alternatives().try(
    Joi.number().integer().positive().allow(null),
    entityReferenceSchema
  ),
  tax_id: Joi.alternatives().try(
    Joi.number().integer().positive().allow(null),
    entityReferenceSchema
  ),
  image: Joi.alternatives().try(
    Joi.string(),
    entityReferenceSchema
  ),
  images: Joi.alternatives().try(
    Joi.string(),
    entityReferenceSchema
  )
});

// Announcement schema with ref_key - extends createAnnouncementSchema
const announcementWithRefSchema = createAnnouncementSchema.keys({
  ref_key: Joi.string().optional()
});

// Widget schema with ref_key - extends createWidgetSchema
const widgetWithRefSchema = createWidgetSchema.keys({
  ref_key: Joi.string().optional()
});

// Simple Slider schema with ref_key - extends createSimpleSliderSchema
const simpleSliderWithRefSchema = createSimpleSliderSchema.keys({
  ref_key: Joi.string().optional()
});

// Product Collection schema with ref_key - extends createProductCollectionSchema
const productCollectionWithRefSchema = createProductCollectionSchema.keys({
  ref_key: Joi.string().optional()
});

// Product Label schema with ref_key - extends createProductLabelSchema
const productLabelWithRefSchema = createProductLabelSchema.keys({
  ref_key: Joi.string().optional()
});

// Product Tag schema with ref_key - extends createProductTagSchema
const productTagWithRefSchema = createProductTagSchema.keys({
  ref_key: Joi.string().optional()
});

// Menu Node schema with ref_key and entity references
const menuNodeWithRefSchema = createMenuNodeSchema.keys({
  ref_key: Joi.string().optional(),
  menu_id: Joi.alternatives().try(
    Joi.number().integer().positive().required(),
    entityReferenceSchema
  ),
  parent_id: Joi.alternatives().try(
    Joi.number().integer().min(0).default(0),
    entityReferenceSchema
  ),
  reference_id: Joi.alternatives().try(
    Joi.number().integer().positive().allow(null),
    entityReferenceSchema
  ),
  has_child: Joi.number().integer().valid(0, 1).default(0)
});

// Simple Slider Item schema with ref_key and entity references
const simpleSliderItemWithRefSchema = createSimpleSliderItemSchema.keys({
  ref_key: Joi.string().optional(),
  simple_slider_id: Joi.alternatives().try(
    Joi.number().integer().positive().required(),
    entityReferenceSchema
  ),
  image: Joi.alternatives().try(
    Joi.string(),
    entityReferenceSchema
  )
});

// FAQ schema with ref_key and entity references
const faqWithRefSchema = createFaqSchema.keys({
  ref_key: Joi.string().optional(),
  category_id: Joi.alternatives().try(
    Joi.number().integer().positive().required(),
    entityReferenceSchema
  )
});

// Product Option schema with ref_key and entity references
const productOptionWithRefSchema = createOptionSchema.keys({
  ref_key: Joi.string().optional(),
  product_id: Joi.alternatives().try(
    Joi.number().integer().positive().required(),
    entityReferenceSchema
  )
});

// Product Variation schema with ref_key and entity references
const productVariationWithRefSchema = createVariationSchema.keys({
  ref_key: Joi.string().optional(),
  product_id: Joi.alternatives().try(
    Joi.number().integer().positive().allow(null),
    entityReferenceSchema
  ),
  configurable_product_id: Joi.alternatives().try(
    Joi.number().integer().positive().required(),
    entityReferenceSchema
  )
});

// Product Cross Sale schema with ref_key and entity references
const productCrossSaleWithRefSchema = createCrossSaleSchema.keys({
  ref_key: Joi.string().optional(),
  from_product_id: Joi.alternatives().try(
    Joi.number().integer().positive().required(),
    entityReferenceSchema
  ),
  to_product_id: Joi.alternatives().try(
    Joi.number().integer().positive().required(),
    entityReferenceSchema
  )
});

// Slug schema with ref_key and entity references
const slugWithRefSchema = createSlugSchema.keys({
  ref_key: Joi.string().optional(),
  reference_id: Joi.alternatives().try(
    Joi.number().integer().positive().required(),
    entityReferenceSchema
  )
});

// Product Relations schema with ref_key and entity references
const productRelationWithRefSchema = Joi.object({
  ref_key: Joi.string().optional(),
  product_id: Joi.alternatives().try(
    Joi.number().integer().positive().required(),
    entityReferenceSchema
  ).required(),
  product_category_ids: Joi.array().items(Joi.alternatives().try(
    Joi.number().integer().positive(),
    entityReferenceSchema
  )).optional(),
  product_collection_ids: Joi.array().items(Joi.alternatives().try(
    Joi.number().integer().positive(),
    entityReferenceSchema
  )).optional(),
  product_label_ids: Joi.array().items(Joi.alternatives().try(
    Joi.number().integer().positive(),
    entityReferenceSchema
  )).optional(),
  product_tag_ids: Joi.array().items(Joi.alternatives().try(
    Joi.number().integer().positive(),
    entityReferenceSchema
  )).optional()
});
const unsplashSearchValidationSchema = Joi.object({
  ref_key: Joi.string().optional(),
  query: Joi.string().required(),
  page: Joi.number().integer().min(1),
  per_page: Joi.number().integer().min(1),
  order_by: Joi.string().valid('latest', 'oldest', 'popular'),
  collections: Joi.string(),
  content_filter: Joi.string().valid('low', 'high'),
  color: Joi.string().valid(
    'black_and_white', 'black', 'white', 'yellow', 'orange',
    'red', 'purple', 'magenta', 'green', 'teal', 'blue'
  ),
  orientation: Joi.string().valid('landscape', 'portrait', 'squarish')
});
// Main bulk creation schema
export const bulkCreationSchema = Joi.object({
  // All entities now using individual validation schemas with ref_key and entity reference support
  languages: Joi.array().items(languageWithRefSchema).optional(),
  tags: Joi.array().items(tagWithRefSchema).optional(),
  posts: Joi.array().items(postWithRefSchema).optional(),
  testimonials: Joi.array().items(testimonialWithRefSchema).optional(),
  teams: Joi.array().items(teamWithRefSchema).optional(),
  currencies: Joi.array().items(currencyWithRefSchema).optional(),
  brands: Joi.array().items(brandWithRefSchema).optional(),
  settings: Joi.array().items(settingWithRefSchema).optional(),
  faq_categories: Joi.array().items(faqCategoryWithRefSchema).optional(),
  product_categories: Joi.array().items(productCategoryWithRefSchema).optional(),
  menus: Joi.array().items(menuWithRefSchema).optional(),
  categories: Joi.array().items(categoryWithRefSchema).optional(),
  pages: Joi.array().items(pageWithRefSchema).optional(),
  ads: Joi.array().items(adWithRefSchema).optional(),
  products: Joi.array().items(productWithRefSchema).optional(),
  announcements: Joi.array().items(announcementWithRefSchema).optional(),
  widgets: Joi.array().items(widgetWithRefSchema).optional(),
  simple_sliders: Joi.array().items(simpleSliderWithRefSchema).optional(),
  product_collections: Joi.array().items(productCollectionWithRefSchema).optional(),
  product_labels: Joi.array().items(productLabelWithRefSchema).optional(),
  product_tags: Joi.array().items(productTagWithRefSchema).optional(),
  menu_nodes: Joi.array().items(menuNodeWithRefSchema).optional(),
  simple_slider_items: Joi.array().items(simpleSliderItemWithRefSchema).optional(),
  faqs: Joi.array().items(faqWithRefSchema).optional(),
  product_options: Joi.array().items(productOptionWithRefSchema).optional(),
  product_variations: Joi.array().items(productVariationWithRefSchema).optional(),
  product_cross_sales: Joi.array().items(productCrossSaleWithRefSchema).optional(),
  slugs: Joi.array().items(slugWithRefSchema).optional(),
  product_relations: Joi.array().items(productRelationWithRefSchema).optional(),
  media_files: Joi.array().items(unsplashSearchValidationSchema).optional()
}).min(1); // At least one entity type must be provided