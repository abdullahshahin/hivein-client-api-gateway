"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const BulkCreationService_1 = __importDefault(require("../services/BulkCreationService"));
class BulkCreationController {
    /**
     * @swagger
     * components:
     *   schemas:
     *     # All schemas below extend their respective individual validation schemas
     *     # with added ref_key support and entity reference capabilities
     *     EntityReference:
     *       type: object
     *       required:
     *         - ref_type
     *         - ref_key
     *       properties:
     *         ref_type:
     *           type: string
     *           description: The type of entity being referenced
     *           example: "brands"
     *         ref_key:
     *           type: string
     *           description: The unique reference key of the entity
     *           example: "nike"
     *
     *     LanguageCreationRequest:
     *       type: object
     *       required:
     *         - lang_name
     *         - lang_locale
     *         - lang_code
     *       properties:
     *         ref_key:
     *           type: string
     *           description: Unique reference key for this entity
     *         lang_name:
     *           type: string
     *           maxLength: 120
     *           example: "English"
     *         lang_locale:
     *           type: string
     *           maxLength: 20
     *           example: "en_US"
     *         lang_code:
     *           type: string
     *           maxLength: 20
     *           example: "en"
     *         lang_flag:
     *           type: string
     *           maxLength: 20
     *           nullable: true
     *           example: "us.png"
     *         lang_is_default:
     *           type: integer
     *           enum: [0, 1]
     *           default: 0
     *         lang_order:
     *           type: integer
     *           minimum: 0
     *           default: 0
     *         lang_is_rtl:
     *           type: integer
     *           enum: [0, 1]
     *           default: 0
     *
     *     TagCreationRequest:
     *       type: object
     *       required:
     *         - name
     *       properties:
     *         ref_key:
     *           type: string
     *         name:
     *           type: string
     *           maxLength: 120
     *         author_id:
     *           oneOf:
     *             - type: integer
     *               minimum: 1
     *               nullable: true
     *             - $ref: '#/components/schemas/EntityReference'
     *         author_type:
     *           type: string
     *           maxLength: 255
     *           default: "Botble\\ACL\\Models\\User"
     *         description:
     *           type: string
     *           maxLength: 400
     *           default: ""
     *         status:
     *           type: string
     *           enum: ["published", "draft", "pending"]
     *           default: "published"
     *
     *     PostCreationRequest:
     *       type: object
     *       required:
     *         - name
     *       properties:
     *         ref_key:
     *           type: string
     *         name:
     *           type: string
     *           maxLength: 255
     *         description:
     *           type: string
     *           maxLength: 400
     *           nullable: true
     *         content:
     *           type: string
     *           nullable: true
     *         status:
     *           type: string
     *           enum: ["published", "draft", "pending"]
     *           default: "published"
     *         author_id:
     *           oneOf:
     *             - type: integer
     *               minimum: 1
     *               nullable: true
     *             - $ref: '#/components/schemas/EntityReference'
     *         author_type:
     *           type: string
     *           maxLength: 255
     *           default: "Botble\\ACL\\Models\\User"
     *         is_featured:
     *           type: integer
     *           enum: [0, 1]
     *           default: 0
     *         image:
     *           type: string
     *           maxLength: 255
     *           nullable: true
     *         format_type:
     *           type: string
     *           maxLength: 30
     *           nullable: true
     *         tag_ids:
     *           type: array
     *           items:
     *             oneOf:
     *               - type: integer
     *                 minimum: 1
     *               - $ref: '#/components/schemas/EntityReference'
     *         category_ids:
     *           type: array
     *           items:
     *             oneOf:
     *               - type: integer
     *                 minimum: 1
     *               - $ref: '#/components/schemas/EntityReference'
     *
     *     TestimonialCreationRequest:
     *       type: object
     *       required:
     *         - name
     *         - content
     *       properties:
     *         ref_key:
     *           type: string
     *         name:
     *           type: string
     *           maxLength: 120
     *         content:
     *           type: string
     *         image:
     *           type: string
     *           maxLength: 255
     *           nullable: true
     *         company:
     *           type: string
     *           maxLength: 120
     *           nullable: true
     *         status:
     *           type: string
     *           enum: ["published", "draft", "pending"]
     *           default: "published"
     *
     *     TeamCreationRequest:
     *       type: object
     *       required:
     *         - name
     *       properties:
     *         ref_key:
     *           type: string
     *         name:
     *           type: string
     *           maxLength: 191
     *         photo:
     *           type: string
     *           maxLength: 191
     *           nullable: true
     *         title:
     *           type: string
     *           maxLength: 191
     *           nullable: true
     *         location:
     *           type: string
     *           maxLength: 191
     *           nullable: true
     *         socials:
     *           type: string
     *           maxLength: 191
     *           nullable: true
     *         status:
     *           type: string
     *           enum: ["published", "draft", "pending"]
     *           default: "published"
     *         content:
     *           type: string
     *           nullable: true
     *         phone:
     *           type: string
     *           maxLength: 15
     *           nullable: true
     *         email:
     *           type: string
     *           format: email
     *           maxLength: 255
     *           nullable: true
     *         address:
     *           type: string
     *           maxLength: 255
     *           nullable: true
     *         website:
     *           type: string
     *           format: uri
     *           maxLength: 255
     *           nullable: true
     *         description:
     *           type: string
     *           maxLength: 400
     *           nullable: true
     *
     *     CurrencyCreationRequest:
     *       type: object
     *       required:
     *         - title
     *         - symbol
     *       properties:
     *         ref_key:
     *           type: string
     *         title:
     *           type: string
     *           maxLength: 255
     *         symbol:
     *           type: string
     *           maxLength: 10
     *         is_prefix_symbol:
     *           type: boolean
     *           default: true
     *         decimals:
     *           type: integer
     *           minimum: 0
     *           maximum: 10
     *           default: 2
     *         order:
     *           type: integer
     *           minimum: 0
     *           default: 0
     *         is_default:
     *           type: boolean
     *           default: false
     *         exchange_rate:
     *           type: number
     *           minimum: 0
     *           exclusiveMinimum: true
     *           default: 1.0
     *
     *     BrandCreationRequest:
     *       type: object
     *       required:
     *         - name
     *       properties:
     *         ref_key:
     *           type: string
     *         name:
     *           type: string
     *           maxLength: 255
     *         description:
     *           type: string
     *           nullable: true
     *         website:
     *           type: string
     *           format: uri
     *           nullable: true
     *         logo:
     *           type: string
     *           nullable: true
     *         status:
     *           type: string
     *           enum: ["published", "draft", "pending"]
     *           default: "published"
     *         order:
     *           type: integer
     *           minimum: 0
     *           default: 0
     *         is_featured:
     *           type: integer
     *           enum: [0, 1]
     *           default: 0
     *
     *     SettingCreationRequest:
     *       type: object
     *       required:
     *         - key
     *       properties:
     *         ref_key:
     *           type: string
     *         key:
     *           type: string
     *           maxLength: 255
     *         value:
     *           type: string
     *           nullable: true
     *
     *     FaqCategoryCreationRequest:
     *       type: object
     *       required:
     *         - name
     *       properties:
     *         ref_key:
     *           type: string
     *         name:
     *           type: string
     *           maxLength: 255
     *         order:
     *           type: integer
     *           minimum: 0
     *           default: 0
     *         status:
     *           type: string
     *           enum: ["published", "draft", "pending"]
     *           default: "published"
     *         description:
     *           type: string
     *           nullable: true
     *
     *     ProductCategoryCreationRequest:
     *       type: object
     *       required:
     *         - name
     *       properties:
     *         ref_key:
     *           type: string
     *         name:
     *           type: string
     *           maxLength: 255
     *         parent_id:
     *           oneOf:
     *             - type: integer
     *               minimum: 0
     *               default: 0
     *             - $ref: '#/components/schemas/EntityReference'
     *         description:
     *           type: string
     *           nullable: true
     *         status:
     *           type: string
     *           enum: ["published", "draft", "pending"]
     *           default: "published"
     *         order:
     *           type: integer
     *           minimum: 0
     *           default: 0
     *         image:
     *           type: string
     *           nullable: true
     *         is_featured:
     *           type: integer
     *           enum: [0, 1]
     *           default: 0
     *         icon:
     *           type: string
     *           nullable: true
     *         icon_image:
     *           type: string
     *           nullable: true
     *
     *     MenuCreationRequest:
     *       type: object
     *       required:
     *         - name
     *         - slug
     *       properties:
     *         ref_key:
     *           type: string
     *         name:
     *           type: string
     *           maxLength: 255
     *         slug:
     *           type: string
     *           maxLength: 255
     *         status:
     *           type: string
     *           enum: ["published", "draft", "pending"]
     *           default: "published"
     *
     *     CategoryCreationRequest:
     *       type: object
     *       required:
     *         - name
     *       properties:
     *         ref_key:
     *           type: string
     *         name:
     *           type: string
     *           maxLength: 255
     *         parent_id:
     *           oneOf:
     *             - type: integer
     *               minimum: 0
     *               default: 0
     *             - $ref: '#/components/schemas/EntityReference'
     *         description:
     *           type: string
     *           nullable: true
     *         status:
     *           type: string
     *           enum: ["published", "draft", "pending"]
     *           default: "published"
     *         author_id:
     *           oneOf:
     *             - type: integer
     *               nullable: true
     *             - $ref: '#/components/schemas/EntityReference'
     *         author_type:
     *           type: string
     *           nullable: true
     *         icon:
     *           type: string
     *           nullable: true
     *         order:
     *           type: integer
     *           minimum: 0
     *           default: 0
     *         is_featured:
     *           type: integer
     *           enum: [0, 1]
     *           default: 0
     *         is_default:
     *           type: integer
     *           enum: [0, 1]
     *           default: 0
     *
     *     PageCreationRequest:
     *       type: object
     *       required:
     *         - name
     *       properties:
     *         ref_key:
     *           type: string
     *         name:
     *           type: string
     *           maxLength: 255
     *         content:
     *           type: string
     *           nullable: true
     *         user_id:
     *           oneOf:
     *             - type: integer
     *               nullable: true
     *             - $ref: '#/components/schemas/EntityReference'
     *         image:
     *           type: string
     *           nullable: true
     *         template:
     *           type: string
     *           maxLength: 60
     *           default: "default"
     *         description:
     *           type: string
     *           nullable: true
     *         status:
     *           type: string
     *           enum: ["published", "draft", "pending"]
     *           default: "published"
     *
     *     AdCreationRequest:
     *       type: object
     *       required:
     *         - name
     *         - key
     *       properties:
     *         ref_key:
     *           type: string
     *         name:
     *           type: string
     *           maxLength: 255
     *         expired_at:
     *           type: string
     *           format: date-time
     *           nullable: true
     *         location:
     *           type: string
     *           maxLength: 120
     *           nullable: true
     *         key:
     *           type: string
     *           maxLength: 120
     *         image:
     *           type: string
     *           nullable: true
     *         url:
     *           type: string
     *           nullable: true
     *         clicked:
     *           type: integer
     *           minimum: 0
     *           default: 0
     *         order:
     *           type: integer
     *           minimum: 0
     *           default: 0
     *         status:
     *           type: string
     *           enum: ["published", "draft", "pending"]
     *           default: "published"
     *         open_in_new_tab:
     *           type: integer
     *           enum: [0, 1]
     *           default: 1
     *         tablet_image:
     *           type: string
     *           nullable: true
     *         mobile_image:
     *           type: string
     *           nullable: true
     *
     *     ProductCreationRequest:
     *       type: object
     *       required:
     *         - name
     *       properties:
     *         ref_key:
     *           type: string
     *         name:
     *           type: string
     *           maxLength: 255
     *         description:
     *           type: string
     *           nullable: true
     *         content:
     *           type: string
     *           nullable: true
     *         status:
     *           type: string
     *           enum: ["published", "draft", "pending"]
     *           default: "published"
     *         images:
     *           type: string
     *           nullable: true
     *         sku:
     *           type: string
     *           maxLength: 255
     *           nullable: true
     *         order:
     *           type: integer
     *           minimum: 0
     *           default: 0
     *         quantity:
     *           type: integer
     *           minimum: 0
     *           nullable: true
     *         allow_checkout_when_out_of_stock:
     *           type: integer
     *           enum: [0, 1]
     *           default: 0
     *         with_storehouse_management:
     *           type: integer
     *           enum: [0, 1]
     *           default: 0
     *         is_featured:
     *           type: integer
     *           enum: [0, 1]
     *           default: 0
     *         brand_id:
     *           oneOf:
     *             - type: integer
     *               nullable: true
     *             - $ref: '#/components/schemas/EntityReference'
     *         is_variation:
     *           type: integer
     *           enum: [0, 1]
     *           default: 0
     *         sale_type:
     *           type: integer
     *           enum: [0, 1]
     *           default: 0
     *         price:
     *           type: number
     *           minimum: 0
     *           nullable: true
     *         sale_price:
     *           type: number
     *           minimum: 0
     *           nullable: true
     *         start_date:
     *           type: string
     *           format: date-time
     *           nullable: true
     *         end_date:
     *           type: string
     *           format: date-time
     *           nullable: true
     *         length:
     *           type: number
     *           minimum: 0
     *           nullable: true
     *         wide:
     *           type: number
     *           minimum: 0
     *           nullable: true
     *         height:
     *           type: number
     *           minimum: 0
     *           nullable: true
     *         weight:
     *           type: number
     *           minimum: 0
     *           nullable: true
     *         tax_id:
     *           oneOf:
     *             - type: integer
     *               nullable: true
     *             - $ref: '#/components/schemas/EntityReference'
     *         views:
     *           type: integer
     *           minimum: 0
     *           default: 0
     *         stock_status:
     *           type: string
     *           enum: ["in_stock", "out_of_stock", "on_backorder"]
     *           default: "in_stock"
     *         image:
     *           type: string
     *           nullable: true
     *         product_type:
     *           type: string
     *           enum: ["physical", "digital"]
     *           default: "physical"
     *         barcode:
     *           type: string
     *           maxLength: 50
     *           nullable: true
     *         cost_per_item:
     *           type: number
     *           minimum: 0
     *           nullable: true
     *         generate_license_code:
     *           type: integer
     *           enum: [0, 1]
     *           default: 0
     *         store_id:
     *           oneOf:
     *             - type: integer
     *               nullable: true
     *             - $ref: '#/components/schemas/EntityReference'
     *
     *     GenericEntityRequest:
     *       type: object
     *       properties:
     *         ref_key:
     *           type: string
     *       additionalProperties: true
     *
     * /api/bulk-create:
     *   post:
     *     summary: Create multiple entities in bulk with proper dependency ordering
     *     tags: [Bulk Operations]
     *     description: |
     *       Creates multiple entities at once in the correct dependency order.
     *       This endpoint allows you to bootstrap an entire application setup in one request.
     *
     *       **Entity Creation Order:**
     *       1. Independent: languages, currencies, brands, settings, faq_categories, product_categories, menus
     *       2. Basic dependent: categories, pages, ads, announcements, widgets, simple_sliders, product_collections, product_labels, product_tags, tags, testimonials, teams
     *       3. Hierarchical: menu_nodes, simple_slider_items, faqs
     *       4. Products: products
     *       5. Product dependent: product_options, product_variations, product_cross_sales
     *       6. Posts: posts (depend on tags and categories)
     *       7. References: slugs
     *
     *       **Reference System:**
     *       Use `ref_key` to create references between entities. Reference other entities using:
     *       ```json
     *       {
     *         "property_name": {
     *           "ref_type": "entity_type",
     *           "ref_key": "unique_key"
     *         }
     *       }
     *       ```
     *
     *       **Example:**
     *       ```json
     *       {
     *         "brands": [
     *           {
     *             "ref_key": "nike",
     *             "name": "Nike",
     *             "description": "Just Do It"
     *           }
     *         ],
     *         "products": [
     *           {
     *             "ref_key": "nike_shoes",
     *             "name": "Nike Air Max",
     *             "brand_id": {
     *               "ref_type": "brands",
     *               "ref_key": "nike"
     *             }
     *           }
     *         ]
     *       }
     *       ```
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             minProperties: 1
     *             properties:
     *               languages:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/LanguageCreationRequest'
     *               tags:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/TagCreationRequest'
     *               posts:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/PostCreationRequest'
     *               testimonials:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/TestimonialCreationRequest'
     *               teams:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/TeamCreationRequest'
     *               currencies:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/CurrencyCreationRequest'
     *               brands:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/BrandCreationRequest'
     *               settings:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/SettingCreationRequest'
     *               faq_categories:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/FaqCategoryCreationRequest'
     *               product_categories:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/ProductCategoryCreationRequest'
     *               menus:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/MenuCreationRequest'
     *               categories:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/CategoryCreationRequest'
     *               pages:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/PageCreationRequest'
     *               ads:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/AdCreationRequest'
     *               products:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/ProductCreationRequest'
     *               announcements:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/GenericEntityRequest'
     *               widgets:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/GenericEntityRequest'
     *               simple_sliders:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/GenericEntityRequest'
     *               product_collections:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/GenericEntityRequest'
     *               product_labels:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/GenericEntityRequest'
     *               product_tags:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/GenericEntityRequest'
     *               menu_nodes:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/GenericEntityRequest'
     *               simple_slider_items:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/GenericEntityRequest'
     *               faqs:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/GenericEntityRequest'
     *               product_options:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/GenericEntityRequest'
     *               product_variations:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/GenericEntityRequest'
     *               product_cross_sales:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/GenericEntityRequest'
     *               slugs:
     *                 type: array
     *                 items:
     *                   $ref: '#/components/schemas/GenericEntityRequest'
     *           examples:
     *             complete_setup:
     *               summary: Complete E-commerce Setup
     *               description: Full setup with languages, currencies, brands, categories, and products
     *               value:
     *                 languages:
     *                   - ref_key: "english"
     *                     lang_name: "English"
     *                     lang_locale: "en_US"
     *                     lang_code: "en"
     *                     lang_flag: "us.png"
     *                     lang_is_default: 1
     *                     lang_order: 0
     *                     lang_is_rtl: 0
     *                 currencies:
     *                   - ref_key: "usd"
     *                     title: "US Dollar"
     *                     symbol: "$"
     *                     is_prefix_symbol: true
     *                     decimals: 2
     *                     is_default: true
     *                     exchange_rate: 1.0
     *                 brands:
     *                   - ref_key: "nike"
     *                     name: "Nike"
     *                     description: "Just Do It"
     *                     status: "published"
     *                     is_featured: 1
     *                 product_categories:
     *                   - ref_key: "footwear"
     *                     name: "Footwear"
     *                     parent_id: 0
     *                     description: "Athletic and casual shoes"
     *                     status: "published"
     *                     is_featured: 1
     *                 products:
     *                   - ref_key: "nike_air_max"
     *                     name: "Nike Air Max 270"
     *                     description: "Comfortable running shoes"
     *                     sku: "NIKE-AM-270"
     *                     price: 150.00
     *                     quantity: 100
     *                     status: "published"
     *                     is_featured: 1
     *                     brand_id:
     *                       ref_type: "brands"
     *                       ref_key: "nike"
     *             blog_setup:
     *               summary: Blog Setup
     *               description: Setup for a blog with categories, tags, and posts
     *               value:
     *                 categories:
     *                   - ref_key: "tech_category"
     *                     name: "Technology"
     *                     description: "Technology articles"
     *                     status: "published"
     *                 tags:
     *                   - ref_key: "ai_tag"
     *                     name: "Artificial Intelligence"
     *                     description: "AI related content"
     *                     status: "published"
     *                 posts:
     *                   - ref_key: "first_post"
     *                     name: "Welcome to Our Tech Blog"
     *                     description: "Introduction to our technology blog"
     *                     content: "<h1>Welcome!</h1><p>This is our first post...</p>"
     *                     status: "published"
     *                     is_featured: 1
     *                     tag_ids:
     *                       - ref_type: "tags"
     *                         ref_key: "ai_tag"
     *                     category_ids:
     *                       - ref_type: "categories"
     *                         ref_key: "tech_category"
     *     responses:
     *       201:
     *         description: Bulk creation completed successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: success
     *                 data:
     *                   type: object
     *                   properties:
     *                     success:
     *                       type: boolean
     *                       description: Whether all operations were successful
     *                     created_entities:
     *                       type: object
     *                       description: Created entities grouped by type
     *                       additionalProperties:
     *                         type: array
     *                         items:
     *                           type: object
     *                     errors:
     *                       type: array
     *                       items:
     *                         type: string
     *                       description: List of errors that occurred during creation
     *                 message:
     *                   type: string
     *                   example: Bulk creation completed successfully
     *       207:
     *         description: Bulk creation completed with some errors
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: partial_success
     *                 data:
     *                   type: object
     *                   properties:
     *                     success:
     *                       type: boolean
     *                     created_entities:
     *                       type: object
     *                       additionalProperties:
     *                         type: array
     *                         items:
     *                           type: object
     *                     errors:
     *                       type: array
     *                       items:
     *                         type: string
     *                 message:
     *                   type: string
     *                   example: Bulk creation completed with 2 errors
     *       400:
     *         description: Bad request - Invalid data provided
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 message:
     *                   type: string
     *                   example: At least one entity type must be provided with data
     *       500:
     *         description: Server error - Creation failed
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 status:
     *                   type: string
     *                   example: error
     *                 message:
     *                   type: string
     *                   example: Bulk creation failed
     */
    async createBulk(req, res) {
        try {
            const bulkData = req.body;
            // Validate that at least one entity type is provided
            const hasData = Object.values(bulkData).some(entityArray => Array.isArray(entityArray) && entityArray.length > 0);
            if (!hasData) {
                res.status(400).json({
                    status: 'error',
                    message: 'At least one entity type must be provided with data'
                });
                return;
            }
            const result = await BulkCreationService_1.default.createBulk(bulkData);
            // Determine response status based on errors
            const statusCode = result.errors.length > 0 ? 207 : 201; // 207 for partial success
            res.status(statusCode).json({
                status: result.errors.length > 0 ? 'partial_success' : 'success',
                data: result,
                message: result.errors.length > 0
                    ? `Bulk creation completed with ${result.errors.length} errors`
                    : 'Bulk creation completed successfully'
            });
        }
        catch (error) {
            res.status(500).json({
                status: 'error',
                message: error.message || 'Bulk creation failed'
            });
        }
    }
}
exports.default = new BulkCreationController();
