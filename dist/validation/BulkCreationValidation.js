"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bulkCreationSchema = void 0;
const joi_1 = __importDefault(require("joi"));
// Import all create validation schemas
const AdValidation_1 = require("./AdValidation");
const AnnouncementValidation_1 = require("./AnnouncementValidation");
const BrandValidation_1 = require("./BrandValidation");
const CategoryValidation_1 = require("./CategoryValidation");
const CurrencyValidation_1 = require("./CurrencyValidation");
const FaqValidation_1 = require("./FaqValidation");
const LanguageValidation_1 = require("./LanguageValidation");
const MenuValidation_1 = require("./MenuValidation");
const pageValidation_1 = require("./pageValidation");
const PostValidation_1 = require("./PostValidation");
const ProductCategoryValidation_1 = require("./ProductCategoryValidation");
const ProductCollectionValidation_1 = require("./ProductCollectionValidation");
const ProductCrossSaleValidation_1 = require("./ProductCrossSaleValidation");
const ProductLabelValidation_1 = require("./ProductLabelValidation");
const ProductOptionValidation_1 = require("./ProductOptionValidation");
const ProductTagValidation_1 = require("./ProductTagValidation");
const ProductValidation_1 = require("./ProductValidation");
const ProductVariationValidation_1 = require("./ProductVariationValidation");
const SettingValidation_1 = require("./SettingValidation");
const SimpleSliderValidation_1 = require("./SimpleSliderValidation");
const SlugValidation_1 = require("./SlugValidation");
const TagValidation_1 = require("./TagValidation");
const TeamValidation_1 = require("./TeamValidation");
const TestimonialValidation_1 = require("./TestimonialValidation");
const WidgetValidation_1 = require("./WidgetValidation");
// Reference schema for entity references
const entityReferenceSchema = joi_1.default.object({
    ref_type: joi_1.default.string().required(),
    ref_key: joi_1.default.string().required()
});
// Language schema with ref_key - extends createLanguageSchema
const languageWithRefSchema = LanguageValidation_1.createLanguageSchema.keys({
    ref_key: joi_1.default.string().optional()
});
// Tag schema with ref_key and entity references - extends createTagSchema
const tagWithRefSchema = TagValidation_1.createTagSchema.keys({
    ref_key: joi_1.default.string().optional(),
    author_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().allow(null), entityReferenceSchema)
});
// Post schema with ref_key and entity references - extends createPostSchema
const postWithRefSchema = PostValidation_1.createPostSchema.keys({
    ref_key: joi_1.default.string().optional(),
    author_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().allow(null), entityReferenceSchema),
    tag_ids: joi_1.default.array().items(joi_1.default.alternatives().try(joi_1.default.number().integer().positive(), entityReferenceSchema)),
    category_ids: joi_1.default.array().items(joi_1.default.alternatives().try(joi_1.default.number().integer().positive(), entityReferenceSchema)),
    image: joi_1.default.alternatives().try(joi_1.default.string(), entityReferenceSchema)
});
// Testimonial schema with ref_key - extends createTestimonialSchema
const testimonialWithRefSchema = TestimonialValidation_1.createTestimonialSchema.keys({
    ref_key: joi_1.default.string().optional()
});
// Team schema with ref_key - extends createTeamSchema
const teamWithRefSchema = TeamValidation_1.createTeamSchema.keys({
    ref_key: joi_1.default.string().optional()
});
// Currency schema with ref_key - extends createCurrencySchema
const currencyWithRefSchema = CurrencyValidation_1.createCurrencySchema.keys({
    ref_key: joi_1.default.string().optional()
});
// Brand schema with ref_key - extends createBrandSchema but allows 'pending' status
const brandWithRefSchema = BrandValidation_1.createBrandSchema.keys({
    ref_key: joi_1.default.string().optional(),
    logo: joi_1.default.alternatives().try(joi_1.default.string(), entityReferenceSchema),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'pending').default('published')
});
// Setting schema with ref_key - extends createSettingSchema
const settingWithRefSchema = SettingValidation_1.createSettingSchema.keys({
    ref_key: joi_1.default.string().optional(),
    value: joi_1.default.any()
});
// FAQ Category schema with ref_key - extends createFaqCategorySchema
const faqCategoryWithRefSchema = FaqValidation_1.createFaqCategorySchema.keys({
    ref_key: joi_1.default.string().optional()
});
// Product Category schema with ref_key and entity references
const productCategoryWithRefSchema = ProductCategoryValidation_1.createProductCategorySchema.keys({
    ref_key: joi_1.default.string().optional(),
    parent_id: joi_1.default.alternatives().try(joi_1.default.number().integer().min(0).default(0), entityReferenceSchema),
    image: joi_1.default.alternatives().try(joi_1.default.string(), entityReferenceSchema)
});
// Menu schema with ref_key - extends createMenuSchema
const menuWithRefSchema = MenuValidation_1.createMenuSchema.keys({
    ref_key: joi_1.default.string().optional()
});
// Category schema with ref_key and entity references
const categoryWithRefSchema = CategoryValidation_1.createCategorySchema.keys({
    ref_key: joi_1.default.string().optional(),
    parent_id: joi_1.default.alternatives().try(joi_1.default.number().integer().min(0).default(0), entityReferenceSchema),
    author_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().allow(null), entityReferenceSchema)
});
// Page schema with ref_key and entity references
const pageWithRefSchema = pageValidation_1.createPageSchema.keys({
    ref_key: joi_1.default.string().optional(),
    user_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().allow(null), entityReferenceSchema),
    image: joi_1.default.alternatives().try(joi_1.default.string(), entityReferenceSchema)
});
// Ad schema with ref_key - extends createAdSchema but allows 'pending' status
const adWithRefSchema = AdValidation_1.createAdSchema.keys({
    ref_key: joi_1.default.string().optional(),
    image: joi_1.default.alternatives().try(joi_1.default.string(), entityReferenceSchema),
    status: joi_1.default.string().max(60).valid('published', 'draft', 'pending').default('published'),
    open_in_new_tab: joi_1.default.number().integer().valid(0, 1).default(1)
});
// Product schema with ref_key and entity references
const productWithRefSchema = ProductValidation_1.createProductSchema.keys({
    ref_key: joi_1.default.string().optional(),
    brand_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().allow(null), entityReferenceSchema),
    tax_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().allow(null), entityReferenceSchema),
    image: joi_1.default.alternatives().try(joi_1.default.string(), entityReferenceSchema),
    images: joi_1.default.alternatives().try(joi_1.default.string(), entityReferenceSchema)
});
// Announcement schema with ref_key - extends createAnnouncementSchema
const announcementWithRefSchema = AnnouncementValidation_1.createAnnouncementSchema.keys({
    ref_key: joi_1.default.string().optional()
});
// Widget schema with ref_key - extends createWidgetSchema
const widgetWithRefSchema = WidgetValidation_1.createWidgetSchema.keys({
    ref_key: joi_1.default.string().optional()
});
// Simple Slider schema with ref_key - extends createSimpleSliderSchema
const simpleSliderWithRefSchema = SimpleSliderValidation_1.createSimpleSliderSchema.keys({
    ref_key: joi_1.default.string().optional()
});
// Product Collection schema with ref_key - extends createProductCollectionSchema
const productCollectionWithRefSchema = ProductCollectionValidation_1.createProductCollectionSchema.keys({
    ref_key: joi_1.default.string().optional()
});
// Product Label schema with ref_key - extends createProductLabelSchema
const productLabelWithRefSchema = ProductLabelValidation_1.createProductLabelSchema.keys({
    ref_key: joi_1.default.string().optional()
});
// Product Tag schema with ref_key - extends createProductTagSchema
const productTagWithRefSchema = ProductTagValidation_1.createProductTagSchema.keys({
    ref_key: joi_1.default.string().optional()
});
// Menu Node schema with ref_key and entity references
const menuNodeWithRefSchema = MenuValidation_1.createMenuNodeSchema.keys({
    ref_key: joi_1.default.string().optional(),
    menu_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().required(), entityReferenceSchema),
    parent_id: joi_1.default.alternatives().try(joi_1.default.number().integer().min(0).default(0), entityReferenceSchema),
    reference_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().allow(null), entityReferenceSchema),
    has_child: joi_1.default.number().integer().valid(0, 1).default(0)
});
// Simple Slider Item schema with ref_key and entity references
const simpleSliderItemWithRefSchema = SimpleSliderValidation_1.createSimpleSliderItemSchema.keys({
    ref_key: joi_1.default.string().optional(),
    simple_slider_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().required(), entityReferenceSchema),
    image: joi_1.default.alternatives().try(joi_1.default.string(), entityReferenceSchema)
});
// FAQ schema with ref_key and entity references
const faqWithRefSchema = FaqValidation_1.createFaqSchema.keys({
    ref_key: joi_1.default.string().optional(),
    category_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().required(), entityReferenceSchema)
});
// Product Option schema with ref_key and entity references
const productOptionWithRefSchema = ProductOptionValidation_1.createOptionSchema.keys({
    ref_key: joi_1.default.string().optional(),
    product_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().required(), entityReferenceSchema)
});
// Product Variation schema with ref_key and entity references
const productVariationWithRefSchema = ProductVariationValidation_1.createVariationSchema.keys({
    ref_key: joi_1.default.string().optional(),
    product_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().allow(null), entityReferenceSchema),
    configurable_product_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().required(), entityReferenceSchema)
});
// Product Cross Sale schema with ref_key and entity references
const productCrossSaleWithRefSchema = ProductCrossSaleValidation_1.createCrossSaleSchema.keys({
    ref_key: joi_1.default.string().optional(),
    from_product_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().required(), entityReferenceSchema),
    to_product_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().required(), entityReferenceSchema)
});
// Slug schema with ref_key and entity references
const slugWithRefSchema = SlugValidation_1.createSlugSchema.keys({
    ref_key: joi_1.default.string().optional(),
    reference_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().required(), entityReferenceSchema)
});
// Product Relations schema with ref_key and entity references
const productRelationWithRefSchema = joi_1.default.object({
    ref_key: joi_1.default.string().optional(),
    product_id: joi_1.default.alternatives().try(joi_1.default.number().integer().positive().required(), entityReferenceSchema).required(),
    product_category_ids: joi_1.default.array().items(joi_1.default.alternatives().try(joi_1.default.number().integer().positive(), entityReferenceSchema)).optional(),
    product_collection_ids: joi_1.default.array().items(joi_1.default.alternatives().try(joi_1.default.number().integer().positive(), entityReferenceSchema)).optional(),
    product_label_ids: joi_1.default.array().items(joi_1.default.alternatives().try(joi_1.default.number().integer().positive(), entityReferenceSchema)).optional(),
    product_tag_ids: joi_1.default.array().items(joi_1.default.alternatives().try(joi_1.default.number().integer().positive(), entityReferenceSchema)).optional()
});
const unsplashSearchValidationSchema = joi_1.default.object({
    ref_key: joi_1.default.string().optional(),
    query: joi_1.default.string().required(),
    page: joi_1.default.number().integer().min(1),
    per_page: joi_1.default.number().integer().min(1),
    order_by: joi_1.default.string().valid('latest', 'oldest', 'popular'),
    collections: joi_1.default.string(),
    content_filter: joi_1.default.string().valid('low', 'high'),
    color: joi_1.default.string().valid('black_and_white', 'black', 'white', 'yellow', 'orange', 'red', 'purple', 'magenta', 'green', 'teal', 'blue'),
    orientation: joi_1.default.string().valid('landscape', 'portrait', 'squarish')
});
// Main bulk creation schema
exports.bulkCreationSchema = joi_1.default.object({
    // All entities now using individual validation schemas with ref_key and entity reference support
    languages: joi_1.default.array().items(languageWithRefSchema).optional(),
    tags: joi_1.default.array().items(tagWithRefSchema).optional(),
    posts: joi_1.default.array().items(postWithRefSchema).optional(),
    testimonials: joi_1.default.array().items(testimonialWithRefSchema).optional(),
    teams: joi_1.default.array().items(teamWithRefSchema).optional(),
    currencies: joi_1.default.array().items(currencyWithRefSchema).optional(),
    brands: joi_1.default.array().items(brandWithRefSchema).optional(),
    settings: joi_1.default.array().items(settingWithRefSchema).optional(),
    faq_categories: joi_1.default.array().items(faqCategoryWithRefSchema).optional(),
    product_categories: joi_1.default.array().items(productCategoryWithRefSchema).optional(),
    menus: joi_1.default.array().items(menuWithRefSchema).optional(),
    categories: joi_1.default.array().items(categoryWithRefSchema).optional(),
    pages: joi_1.default.array().items(pageWithRefSchema).optional(),
    ads: joi_1.default.array().items(adWithRefSchema).optional(),
    products: joi_1.default.array().items(productWithRefSchema).optional(),
    announcements: joi_1.default.array().items(announcementWithRefSchema).optional(),
    widgets: joi_1.default.array().items(widgetWithRefSchema).optional(),
    simple_sliders: joi_1.default.array().items(simpleSliderWithRefSchema).optional(),
    product_collections: joi_1.default.array().items(productCollectionWithRefSchema).optional(),
    product_labels: joi_1.default.array().items(productLabelWithRefSchema).optional(),
    product_tags: joi_1.default.array().items(productTagWithRefSchema).optional(),
    menu_nodes: joi_1.default.array().items(menuNodeWithRefSchema).optional(),
    simple_slider_items: joi_1.default.array().items(simpleSliderItemWithRefSchema).optional(),
    faqs: joi_1.default.array().items(faqWithRefSchema).optional(),
    product_options: joi_1.default.array().items(productOptionWithRefSchema).optional(),
    product_variations: joi_1.default.array().items(productVariationWithRefSchema).optional(),
    product_cross_sales: joi_1.default.array().items(productCrossSaleWithRefSchema).optional(),
    slugs: joi_1.default.array().items(slugWithRefSchema).optional(),
    product_relations: joi_1.default.array().items(productRelationWithRefSchema).optional(),
    media_files: joi_1.default.array().items(unsplashSearchValidationSchema).optional()
}).min(1); // At least one entity type must be provided
