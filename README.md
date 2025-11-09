# hivein-client-api-gateway

A modular TypeScript API application that provides CRUD operations for MySQL databases using Sequelize ORM.

## Features

- Typescript-based application with modular structure
- CRUD operations for database entities with relationships
- API filtering to expose only necessary data
- Swagger documentation for API testing
- Sequelize ORM for database operations
- Data relationships handling
- Joi validation for request data
- Error handling middleware
- Comprehensive e-commerce product management system

## Schema

The application serves the following database schema:

### Menus

- Menus table with menu entries
- Menu nodes with hierarchical relationships
- Parent-child relationships between menu nodes

### Categories

- Categories with hierarchical relationships
- Parent-child relationships between categories

### Pages

- Pages with content, templates, and metadata

### Slugs

- URL-friendly slugs for various entities
- Reference-based slug management

### Products (E-commerce)

- **Products** - Main product catalog with comprehensive product information
- **Product Categories** - Hierarchical category system for products
- **Product Collections** - Curated product collections/groups
- **Product Labels** - Labels for product classification and tagging
- **Product Tags** - Flexible tagging system for products
- **Product Cross-Sale Relations** - Cross-selling and upselling product relationships
- **Product Variations** - Product variants with configurable attributes
- **Product Variation Items** - Individual attribute assignments for variations
- **Product Options** - Customizable product options (size, color, etc.)
- **Product Option Values** - Individual values for product options
- **Product Attributes** - Product attribute definitions
- **Product Attribute Sets** - Grouped attribute sets
- **Product-Category Relationships** - Many-to-many relationships
- **Product-Collection Relationships** - Many-to-many relationships
- **Product-Label Relationships** - Many-to-many relationships for product labeling
- **Product-Tag Relationships** - Many-to-many relationships for product tagging

## Setup

### Prerequisites

- Node.js (v14+)
- MySQL database

### Installation

1. Clone the repository:
```
git clone <repository-url>
cd mysql-api-layer
```

2. Install dependencies:
```
npm install
```

3. Create a `.env` file in the root directory with the following content:
```
DB_HOST=localhost
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=your_database_name
DB_PORT=3306
PORT=3000
NODE_ENV=development
```

4. Build the application:
```
npm run build
```

5. Start the application:
```
npm start
```

For development with hot reloading:
```
npm run dev
```

## API Documentation

The API documentation is available using Swagger UI at:

```
http://localhost:3000/api-docs
```

## API Endpoints

### Menus

- `GET /api/menus` - Get all menus
- `GET /api/menus/search?q={query}` - Search menus by name or slug
- `GET /api/menus/{id}` - Get menu by ID with nested nodes
- `GET /api/menus/slug/{slug}` - Get menu by slug with nested nodes
- `POST /api/menus` - Create a new menu
- `PUT /api/menus/{id}` - Update a menu
- `DELETE /api/menus/{id}` - Delete a menu and its nodes

### Menu Nodes

- `GET /api/menu-nodes/menu/{menuId}` - Get all nodes for a menu
- `GET /api/menu-nodes/{id}` - Get a menu node by ID with its children
- `POST /api/menu-nodes` - Create a new menu node
- `PUT /api/menu-nodes/{id}` - Update a menu node
- `DELETE /api/menu-nodes/{id}` - Delete a menu node and its children
- `PUT /api/menu-nodes/positions` - Update positions of menu nodes

### Categories

- `GET /api/categories` - Get all categories
- `GET /api/categories/hierarchy` - Get category hierarchy
- `GET /api/categories/search?q={query}` - Search categories by name
- `GET /api/categories/{id}` - Get category by ID with children
- `POST /api/categories` - Create a new category
- `PUT /api/categories/{id}` - Update a category
- `DELETE /api/categories/{id}` - Delete a category and its children

### Pages

- `GET /api/pages` - Get all pages
- `GET /api/pages/search?q={query}` - Search pages by name or content
- `GET /api/pages/{id}` - Get page by ID
- `POST /api/pages` - Create a new page
- `PUT /api/pages/{id}` - Update a page
- `DELETE /api/pages/{id}` - Delete a page

### Slugs

- `GET /api/slugs` - Get all slugs
- `GET /api/slugs/search?q={query}` - Search slugs by key or prefix
- `GET /api/slugs/{id}` - Get slug by ID
- `GET /api/slugs/key/{key}` - Get slug by key
- `GET /api/slugs/reference` - Get slug by reference
- `POST /api/slugs` - Create a new slug
- `PUT /api/slugs/{id}` - Update a slug
- `DELETE /api/slugs/{id}` - Delete a slug
- `DELETE /api/slugs/reference` - Delete slugs by reference

### Products

- `GET /api/products` - Get all products with filtering options
- `GET /api/products/search?q={query}` - Search products by name, description, or SKU
- `GET /api/products/featured` - Get featured products
- `GET /api/products/{id}` - Get product by ID with all relationships
- `GET /api/products/sku/{sku}` - Get product by SKU
- `GET /api/products/collection/{collectionId}` - Get products by collection
- `GET /api/products/label/{labelId}` - Get products by label
- `GET /api/products/tag/{tagId}` - Get products by tag
- `POST /api/products` - Create a new product
- `PUT /api/products/{id}` - Update a product
- `DELETE /api/products/{id}` - Delete a product
- `PUT /api/products/{id}/categories` - Update product categories
- `PUT /api/products/{id}/collections` - Update product collections
- `PUT /api/products/{id}/labels` - Update product labels
- `PUT /api/products/{id}/tags` - Update product tags
- `POST /api/products/{id}/labels/{labelId}` - Add label to product
- `DELETE /api/products/{id}/labels/{labelId}` - Remove label from product
- `POST /api/products/{id}/tags/{tagId}` - Add tag to product
- `DELETE /api/products/{id}/tags/{tagId}` - Remove tag from product
- `PUT /api/products/{id}/stock` - Update product stock

### Product Categories

- `GET /api/product-categories` - Get all product categories
- `GET /api/product-categories/hierarchy` - Get category hierarchy tree
- `GET /api/product-categories/featured` - Get featured categories
- `GET /api/product-categories/root` - Get root categories
- `GET /api/product-categories/search?q={query}` - Search categories
- `GET /api/product-categories/{id}` - Get category by ID with children
- `GET /api/product-categories/{id}/products` - Get category with products
- `GET /api/product-categories/{id}/children` - Get category children
- `POST /api/product-categories` - Create a new category
- `PUT /api/product-categories/{id}` - Update a category
- `DELETE /api/product-categories/{id}` - Delete a category and its children
- `PUT /api/product-categories/positions` - Update category positions

### Product Collections

- `GET /api/product-collections` - Get all product collections
- `GET /api/product-collections/featured` - Get featured collections
- `GET /api/product-collections/search?q={query}` - Search collections
- `GET /api/product-collections/{id}` - Get collection by ID
- `GET /api/product-collections/slug/{slug}` - Get collection by slug
- `GET /api/product-collections/{id}/products` - Get collection with products
- `POST /api/product-collections` - Create a new collection
- `PUT /api/product-collections/{id}` - Update a collection
- `DELETE /api/product-collections/{id}` - Delete a collection
- `PUT /api/product-collections/{id}/products` - Update collection products

### Product Labels

- `GET /api/product-labels` - Get all product labels
- `GET /api/product-labels/search?q={query}` - Search labels by name
- `GET /api/product-labels/{id}` - Get label by ID
- `GET /api/product-labels/{id}/products` - Get label with products
- `POST /api/product-labels` - Create a new label
- `PUT /api/product-labels/{id}` - Update a label
- `DELETE /api/product-labels/{id}` - Delete a label
- `PUT /api/product-labels/{id}/products` - Update label products

### Product Tags

- `GET /api/product-tags` - Get all product tags
- `GET /api/product-tags/search?q={query}` - Search tags by name or description
- `GET /api/product-tags/{id}` - Get tag by ID
- `GET /api/product-tags/{id}/products` - Get tag with products
- `POST /api/product-tags` - Create a new tag
- `PUT /api/product-tags/{id}` - Update a tag
- `DELETE /api/product-tags/{id}` - Delete a tag
- `PUT /api/product-tags/{id}/products` - Update tag products

### Product Cross-Sale Relations

- `GET /api/product-cross-sales` - Get all cross-sale relations
- `GET /api/product-cross-sales/product/{productId}` - Get cross-sales for a product
- `POST /api/product-cross-sales` - Create a new cross-sale relation
- `PUT /api/product-cross-sales/{fromProductId}/{toProductId}` - Update cross-sale relation
- `DELETE /api/product-cross-sales/{fromProductId}/{toProductId}` - Delete cross-sale relation
- `PUT /api/product-cross-sales/product/{productId}` - Bulk update product cross-sales

### Product Variations

- `GET /api/product-variations` - Get all product variations
- `GET /api/product-variations/product/{productId}` - Get variations for a configurable product
- `GET /api/product-variations/{id}` - Get variation by ID
- `POST /api/product-variations` - Create a new variation
- `PUT /api/product-variations/{id}` - Update a variation
- `DELETE /api/product-variations/{id}` - Delete a variation
- `PUT /api/product-variations/{id}/items` - Update variation items (attributes)
- `PUT /api/product-variations/default/{productId}/{variationId}` - Set default variation
- `GET /api/product-variations/default/{productId}` - Get default variation

### Product Options

- `GET /api/product-options` - Get all product options
- `GET /api/product-options/product/{productId}` - Get options for a product
- `GET /api/product-options/{id}` - Get option by ID
- `POST /api/product-options` - Create a new option
- `PUT /api/product-options/{id}` - Update an option
- `DELETE /api/product-options/{id}` - Delete an option
- `GET /api/product-option-values/{id}` - Get option value by ID
- `POST /api/product-option-values` - Create a new option value
- `PUT /api/product-option-values/{id}` - Update an option value
- `DELETE /api/product-option-values/{id}` - Delete an option value

## Settings

- `GET /api/settings` - Get all settings
- `GET /api/settings/search?q={query}` - Search settings by key or value
- `GET /api/settings/{id}` - Get setting by ID
- `GET /api/settings/key/{key}` - Get setting by key
- `POST /api/settings` - Create a new setting
- `PUT /api/settings/{id}` - Update a setting
- `DELETE /api/settings/{id}` - Delete a setting

## Widgets

- `GET /api/widgets` - Get all widgets
- `GET /api/widgets/{id}` - Get widget by ID
- `POST /api/widgets` - Create a new widget
- `PUT /api/widgets/{id}` - Update a widget
- `DELETE /api/widgets/{id}` - Delete a widget

## Simple Sliders

- `GET /api/simple-sliders` - Get all sliders
- `GET /api/simple-sliders/{id}` - Get slider by ID with items
- `GET /api/simple-sliders/key/{key}` - Get slider by key with items
- `POST /api/simple-sliders` - Create a new slider
- `PUT /api/simple-sliders/{id}` - Update a slider
- `DELETE /api/simple-sliders/{id}` - Delete a slider and its items

## Simple Slider Items

- `GET /api/simple-slider-items` - Get all slider items
- `GET /api/simple-slider-items/{id}` - Get slider item by ID
- `GET /api/simple-slider-items/slider/{sliderId}` - Get items by slider ID
- `POST /api/simple-slider-items` - Create a new slider item
- `PUT /api/simple-slider-items/{id}` - Update a slider item
- `DELETE /api/simple-slider-items/{id}` - Delete a slider item

## FAQ Categories

- `GET /api/faq-categories` - Get all FAQ categories
- `GET /api/faq-categories/{id}` - Get FAQ category by ID
- `GET /api/faq-categories/{id}/faqs` - Get FAQ category with its FAQs
- `POST /api/faq-categories` - Create a new FAQ category
- `PUT /api/faq-categories/{id}` - Update a FAQ category
- `DELETE /api/faq-categories/{id}` - Delete a FAQ category and its FAQs

## FAQs

- `GET /api/faqs` - Get all FAQs
- `GET /api/faqs/search?q={query}` - Search FAQs by question or answer
- `GET /api/faqs/{id}` - Get FAQ by ID
- `GET /api/faqs/category/{categoryId}` - Get FAQs by category
- `POST /api/faqs` - Create a new FAQ
- `PUT /api/faqs/{id}` - Update a FAQ
- `DELETE /api/faqs/{id}` - Delete a FAQ

## Key Features

### Settings Management
- Global application settings with key-value storage
- Search functionality across keys and values
- Unique key constraint validation

### Widget Management
- Widget configuration for different themes and sidebars
- Position-based ordering
- JSON data storage for widget configuration

### Slider Management
- Simple slider creation with key-based access
- Hierarchical slider item management
- Image and link management for slider items
- Ordering support for slider items

### Advertisement Management
- Comprehensive ad management with responsive images
- Click tracking functionality
- Location-based ad filtering
- Expiration date management
- Multiple image formats (desktop, tablet, mobile)

### Announcement System
- Rich announcement management with action buttons
- Active announcement filtering based on date ranges
- Dismissible announcement support
- Scheduled announcement activation

### FAQ System
- Hierarchical FAQ organization with categories
- Search functionality across questions and answers
- Category-based FAQ filtering
- Status management for both categories and FAQs

### Product Management
- Comprehensive product CRUD with all fields from the database schema
- Support for product variations and different product types (physical/digital)
- Stock management with automatic stock status updates
- SKU auto-generation and uniqueness validation
- Product search across multiple fields

### Category Management
- Hierarchical category structure with unlimited nesting
- Category tree building with proper parent-child relationships
- Featured category support
- Category positioning and ordering

### Collection Management
- Product collections for curated product groups
- Slug-based URL routing
- Many-to-many relationships with products
- Featured collection support

### Label Management
- Product labeling system for classification and tagging
- Many-to-many relationships between products and labels
- Label search and filtering capabilities
- Bulk label assignment and removal

### Tag Management
- Flexible product tagging system with descriptions
- Many-to-many relationships between products and tags
- Tag search by name and description
- Bulk tag assignment and removal operations

### Cross-Sale Management
- Product cross-selling and upselling relationships
- Support for variant pricing and price types (fixed/percent)
- Bulk cross-sale relationship management
- Configurable application to product variations

### Product Variation System
- Complete product variation management for configurable products
- Support for product attributes and variation items
- Default variation assignment and management
- Automatic variation item handling with attributes

### Product Options System
- Flexible product options for customization (size, color, etc.)
- Option values with price affects (fixed or percentage)
- Hierarchical option management with ordering
- Support for required and optional product options

### Relationship Management
- Products can belong to multiple categories
- Products can be in multiple collections
- Products can have multiple labels for flexible labeling
- Products can have multiple tags for flexible tagging
- Products can have cross-sale relationships with other products
- Products can have multiple variations with different attributes
- Products can have customizable options with values
- Automatic relationship updates through dedicated endpoints
- Proper cascade deletion handling

### Advanced Features
- Comprehensive filtering and pagination
- Search functionality across all entities
- Featured item support
- Status management (published/draft/pending)
- Automatic slug generation with uniqueness validation
- Stock status management
- Comprehensive validation using Joi schemas

## Project Structure

```
src/
├── app.ts                # Application entry point
├── config/               # Configuration files
│   ├── database.ts       # Database configuration
│   └── swagger.ts        # Swagger configuration
├── controllers/          # Route controllers
│   ├── CategoryController.ts
│   ├── MenuController.ts
│   ├── MenuNodeController.ts
│   ├── PageController.ts
│   ├── SlugController.ts
|   ├── SettingController.ts
│   ├── WidgetController.ts
│   ├── SimpleSliderController.ts
│   ├── SimpleSliderItemController.ts
│   ├── AdController.ts (updated)
│   ├── FaqController.ts
│   ├── FaqCategoryController.ts
│   ├── ProductController.ts
│   ├── ProductCategoryController.ts
│   ├── ProductCollectionController.ts
│   ├── ProductLabelController.ts
│   ├── ProductTagController.ts
│   ├── ProductCrossSaleController.ts
│   ├── ProductVariationController.ts
│   └── ProductOptionController.ts
├── middleware/           # Express middleware
│   ├── errorHandler.ts   # Error handling middleware
│   └── validateRequest.ts # Request validation middleware
├── models/               # Sequelize models
│   ├── Category.ts
│   ├── Menu.ts
│   ├── MenuNode.ts
│   ├── Page.ts
│   ├── Slug.ts
│   ├── Setting.ts
│   ├── Widget.ts
│   ├── SimpleSlider.ts
│   ├── SimpleSliderItem.ts
│   ├── Ad.ts (updated)
│   ├── Faq.ts
│   ├── FaqCategory.ts
│   ├── Product.ts
│   ├── ProductCategory.ts
│   ├── ProductCategoryProduct.ts
│   ├── ProductCollection.ts
│   ├── ProductCollectionProduct.ts
│   ├── ProductLabel.ts
│   ├── ProductLabelProduct.ts
│   ├── ProductTag.ts
│   ├── ProductTagProduct.ts
│   ├── ProductCrossSaleRelation.ts
│   ├── ProductVariation.ts
│   ├── ProductVariationItem.ts
│   ├── ProductOption.ts
│   ├── ProductOptionValue.ts
│   ├── ProductAttribute.ts
│   ├── ProductAttributeSet.ts
│   └── index.ts          # Model associations
├── routes/               # Express routes
│   ├── categoryRoutes.ts
│   ├── menuRoutes.ts
│   ├── pageRoutes.ts
│   ├── slugRoutes.ts
│   ├── productRoutes.ts
│   ├── productCategoryRoutes.ts
│   ├── productCollectionRoutes.ts
│   ├── productLabelRoutes.ts
│   ├── productTagRoutes.ts
│   ├── productCrossSaleRoutes.ts
│   ├── productVariationRoutes.ts
│   ├── productOptionRoutes.ts
|   ├── settingRoutes.ts
│   ├── widgetRoutes.ts
│   ├── simpleSliderRoutes.ts
|   ├── faqRoutes.ts
│   └── index.ts          # Route aggregation
├── services/             # Business logic
│   ├── CategoryService.ts
│   ├── MenuService.ts
│   ├── MenuNodeService.ts
│   ├── PageService.ts
│   ├── SlugService.ts
│   ├── ProductService.ts
│   ├── ProductCategoryService.ts
│   ├── ProductCollectionService.ts
│   ├── ProductLabelService.ts
│   ├── ProductTagService.ts
│   ├── ProductCrossSaleService.ts
│   ├── ProductVariationService.ts
│   └── ProductOptionService.ts
|   ├── SettingService.ts
│   ├── WidgetService.ts
│   ├── SimpleSliderService.ts
│   ├── SimpleSliderItemService.ts
│   ├── AdService.ts (updated)
│   ├── AnnouncementService.ts
│   ├── FaqCategoryService.ts
│   └── FaqService.ts
├── types/                # TypeScript type definitions
│   └── index.ts
├── utils/                # Utility functions
│   └── helpers.ts
└── validation/           # Request validation schemas
    ├── categoryValidation.ts
    ├── menuValidation.ts
    ├── pageValidation.ts
    ├── slugValidation.ts
    ├── SettingValidation.ts
    ├── WidgetValidation.ts
    ├── SimpleSliderValidation.ts
    ├── AdValidation.ts (updated)
    ├── FaqValidation.ts
    ├── ProductValidation.ts
    ├── ProductCategoryValidation.ts
    ├── ProductCollectionValidation.ts
    ├── ProductLabelValidation.ts
    ├── ProductTagValidation.ts
    ├── ProductCrossSaleValidation.ts
    ├── ProductVariationValidation.ts
    └── ProductOptionValidation.ts
```

## Database Schema Support

The API supports the complete e-commerce database schema including:

- `ec_products` - Main products table with all product information
- `ec_product_categories` - Hierarchical product categories
- `ec_product_category_product` - Many-to-many product-category relationships
- `ec_product_collections` - Product collections/groups
- `ec_product_collection_products` - Many-to-many product-collection relationships
- `ec_product_labels` - Product labels for classification
- `ec_product_label_products` - Many-to-many product-label relationships
- `ec_product_tags` - Product tags for flexible tagging
- `ec_product_tag_product` - Many-to-many product-tag relationships
- `ec_product_cross_sale_relations` - Cross-selling product relationships
- `ec_product_variations` - Product variations for configurable products
- `ec_product_variation_items` - Variation attribute assignments
- `ec_options` - Product options (ec_options table)
- `ec_option_value` - Product option values
- `ec_product_attributes` - Product attribute definitions
- `ec_product_attribute_sets` - Grouped attribute sets
- `settings` - Application settings with key-value pairs
- `widgets` - Widget configuration for different themes and sidebars
- `simple_sliders` - Slider configuration
- `simple_slider_items` - Individual slider items with images and links
- `faq_categories` - FAQ category organization
- `faqs` - Frequently asked questions with categorization

All relationships, indexes, and constraints from the original database schema are preserved and handled properly by the ORM.

## License

MIT