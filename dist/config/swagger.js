"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const swaggerDefinition = {
    openapi: '3.0.0',
    info: {
        title: 'MySQL Database API Layer',
        version: '1.0.0',
        description: 'API layer for CRUD operations on MySQL database with Sequelize ORM',
        contact: {
            name: 'API Support',
            email: 'support@example.com'
        }
    },
    servers: [
        {
            url: 'http://localhost:9000',
            description: 'Development server'
        }
    ],
    components: {
        schemas: {
            // ===============================
            // ENTITY REFERENCE SCHEMA
            // ===============================
            EntityReference: {
                type: 'object',
                required: ['ref_type', 'ref_key'],
                properties: {
                    ref_type: {
                        type: 'string',
                        description: 'The type of entity being referenced',
                        example: 'brands'
                    },
                    ref_key: {
                        type: 'string',
                        description: 'The unique reference key of the entity',
                        example: 'nike'
                    }
                }
            },
            // ===============================
            // RESPONSE SCHEMAS (Existing + New)
            // ===============================
            Language: {
                type: 'object',
                properties: {
                    lang_id: {
                        type: 'integer',
                        description: 'Language ID'
                    },
                    lang_name: {
                        type: 'string',
                        description: 'Language name'
                    },
                    lang_locale: {
                        type: 'string',
                        description: 'Language locale'
                    },
                    lang_code: {
                        type: 'string',
                        description: 'Language code'
                    },
                    lang_flag: {
                        type: 'string',
                        description: 'Language flag image'
                    },
                    lang_is_default: {
                        type: 'integer',
                        description: 'Is default language (0 or 1)'
                    },
                    lang_order: {
                        type: 'integer',
                        description: 'Language display order'
                    },
                    lang_is_rtl: {
                        type: 'integer',
                        description: 'Is right-to-left language (0 or 1)'
                    }
                }
            },
            Tag: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Tag ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Tag name'
                    },
                    author_id: {
                        type: 'integer',
                        description: 'Author ID'
                    },
                    author_type: {
                        type: 'string',
                        description: 'Author type'
                    },
                    description: {
                        type: 'string',
                        description: 'Tag description'
                    },
                    status: {
                        type: 'string',
                        description: 'Tag status'
                    }
                }
            },
            Post: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Post ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Post title'
                    },
                    description: {
                        type: 'string',
                        description: 'Post description'
                    },
                    content: {
                        type: 'string',
                        description: 'Post content'
                    },
                    status: {
                        type: 'string',
                        description: 'Post status'
                    },
                    author_id: {
                        type: 'integer',
                        description: 'Author ID'
                    },
                    author_type: {
                        type: 'string',
                        description: 'Author type'
                    },
                    is_featured: {
                        type: 'integer',
                        description: 'Is featured post (0 or 1)'
                    },
                    image: {
                        type: 'string',
                        description: 'Post featured image'
                    },
                    format_type: {
                        type: 'string',
                        description: 'Post format type'
                    }
                }
            },
            Testimonial: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Testimonial ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Customer name'
                    },
                    content: {
                        type: 'string',
                        description: 'Testimonial content'
                    },
                    image: {
                        type: 'string',
                        description: 'Customer image'
                    },
                    company: {
                        type: 'string',
                        description: 'Customer company'
                    },
                    status: {
                        type: 'string',
                        description: 'Testimonial status'
                    }
                }
            },
            Team: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Team member ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Team member name'
                    },
                    photo: {
                        type: 'string',
                        description: 'Team member photo'
                    },
                    title: {
                        type: 'string',
                        description: 'Job title'
                    },
                    location: {
                        type: 'string',
                        description: 'Location'
                    },
                    socials: {
                        type: 'string',
                        description: 'Social media links'
                    },
                    status: {
                        type: 'string',
                        description: 'Team member status'
                    },
                    content: {
                        type: 'string',
                        description: 'Bio content'
                    },
                    phone: {
                        type: 'string',
                        description: 'Phone number'
                    },
                    email: {
                        type: 'string',
                        description: 'Email address'
                    },
                    address: {
                        type: 'string',
                        description: 'Address'
                    },
                    website: {
                        type: 'string',
                        description: 'Personal website'
                    },
                    description: {
                        type: 'string',
                        description: 'Short description'
                    }
                }
            },
            Menu: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Menu ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Menu name'
                    },
                    slug: {
                        type: 'string',
                        description: 'Menu slug'
                    },
                    status: {
                        type: 'string',
                        description: 'Menu status'
                    },
                    nodes: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/MenuNode'
                        }
                    }
                }
            },
            MenuNode: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Menu node ID'
                    },
                    menu_id: {
                        type: 'integer',
                        description: 'Parent menu ID'
                    },
                    parent_id: {
                        type: 'integer',
                        description: 'Parent node ID (0 for root nodes)'
                    },
                    reference_id: {
                        type: 'integer',
                        description: 'Reference ID'
                    },
                    reference_type: {
                        type: 'string',
                        description: 'Reference type'
                    },
                    url: {
                        type: 'string',
                        description: 'URL'
                    },
                    icon_font: {
                        type: 'string',
                        description: 'Icon font'
                    },
                    position: {
                        type: 'integer',
                        description: 'Position'
                    },
                    title: {
                        type: 'string',
                        description: 'Title'
                    },
                    css_class: {
                        type: 'string',
                        description: 'CSS class'
                    },
                    target: {
                        type: 'string',
                        description: 'Target (_self, _blank, etc.)'
                    },
                    has_child: {
                        type: 'integer',
                        description: 'Has child flag (0 or 1)'
                    },
                    children: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/MenuNode'
                        }
                    }
                }
            },
            Category: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Category ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Category name'
                    },
                    parent_id: {
                        type: 'integer',
                        description: 'Parent category ID (0 for root categories)'
                    },
                    description: {
                        type: 'string',
                        description: 'Category description'
                    },
                    status: {
                        type: 'string',
                        description: 'Category status'
                    },
                    author_id: {
                        type: 'integer',
                        description: 'Author ID'
                    },
                    author_type: {
                        type: 'string',
                        description: 'Author type'
                    },
                    icon: {
                        type: 'string',
                        description: 'Icon'
                    },
                    order: {
                        type: 'integer',
                        description: 'Order'
                    },
                    is_featured: {
                        type: 'integer',
                        description: 'Is featured flag (0 or 1)'
                    },
                    is_default: {
                        type: 'integer',
                        description: 'Is default flag (0 or 1)'
                    },
                    children: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/Category'
                        }
                    }
                }
            },
            Page: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Page ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Page name'
                    },
                    content: {
                        type: 'string',
                        description: 'Page content'
                    },
                    user_id: {
                        type: 'integer',
                        description: 'User ID'
                    },
                    image: {
                        type: 'string',
                        description: 'Page image'
                    },
                    template: {
                        type: 'string',
                        description: 'Page template'
                    },
                    description: {
                        type: 'string',
                        description: 'Page description'
                    },
                    status: {
                        type: 'string',
                        description: 'Page status'
                    }
                }
            },
            Slug: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Slug ID'
                    },
                    key: {
                        type: 'string',
                        description: 'Slug key'
                    },
                    reference_id: {
                        type: 'integer',
                        description: 'Reference ID'
                    },
                    reference_type: {
                        type: 'string',
                        description: 'Reference type'
                    },
                    prefix: {
                        type: 'string',
                        description: 'Slug prefix'
                    }
                }
            },
            Ad: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Ad ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Ad name'
                    },
                    expired_at: {
                        type: 'string',
                        format: 'date-time',
                        description: 'Ad expiration date'
                    },
                    location: {
                        type: 'string',
                        description: 'Ad location'
                    },
                    key: {
                        type: 'string',
                        description: 'Ad unique key'
                    },
                    image: {
                        type: 'string',
                        description: 'Ad image URL'
                    },
                    url: {
                        type: 'string',
                        description: 'Ad target URL'
                    },
                    clicked: {
                        type: 'integer',
                        description: 'Number of clicks'
                    },
                    order: {
                        type: 'integer',
                        description: 'Ad display order'
                    },
                    status: {
                        type: 'string',
                        description: 'Ad status'
                    },
                    open_in_new_tab: {
                        type: 'boolean',
                        description: 'Open link in new tab'
                    },
                    tablet_image: {
                        type: 'string',
                        description: 'Tablet specific image URL'
                    },
                    mobile_image: {
                        type: 'string',
                        description: 'Mobile specific image URL'
                    }
                }
            },
            Announcement: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Announcement ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Announcement name'
                    },
                    content: {
                        type: 'string',
                        description: 'Announcement content'
                    },
                    has_action: {
                        type: 'boolean',
                        description: 'Has action button'
                    },
                    action_label: {
                        type: 'string',
                        description: 'Action button label'
                    },
                    action_url: {
                        type: 'string',
                        description: 'Action button URL'
                    },
                    action_open_new_tab: {
                        type: 'boolean',
                        description: 'Open action in new tab'
                    },
                    dismissible: {
                        type: 'boolean',
                        description: 'Can be dismissed'
                    },
                    start_date: {
                        type: 'string',
                        format: 'date-time',
                        description: 'Announcement start date'
                    },
                    end_date: {
                        type: 'string',
                        format: 'date-time',
                        description: 'Announcement end date'
                    },
                    is_active: {
                        type: 'boolean',
                        description: 'Is announcement active'
                    }
                }
            },
            Brand: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Brand ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Brand name'
                    },
                    description: {
                        type: 'string',
                        description: 'Brand description'
                    },
                    website: {
                        type: 'string',
                        description: 'Brand website URL'
                    },
                    logo: {
                        type: 'string',
                        description: 'Brand logo URL'
                    },
                    status: {
                        type: 'string',
                        description: 'Brand status'
                    },
                    order: {
                        type: 'integer',
                        description: 'Brand display order'
                    },
                    is_featured: {
                        type: 'integer',
                        description: 'Is featured brand (0 or 1)'
                    }
                }
            },
            Currency: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Currency ID'
                    },
                    title: {
                        type: 'string',
                        description: 'Currency title'
                    },
                    symbol: {
                        type: 'string',
                        description: 'Currency symbol'
                    },
                    is_prefix_symbol: {
                        type: 'integer',
                        description: 'Symbol position (0=suffix, 1=prefix)'
                    },
                    decimals: {
                        type: 'integer',
                        description: 'Number of decimal places'
                    },
                    order: {
                        type: 'integer',
                        description: 'Currency display order'
                    },
                    is_default: {
                        type: 'boolean',
                        description: 'Is default currency'
                    },
                    exchange_rate: {
                        type: 'number',
                        description: 'Exchange rate'
                    }
                }
            },
            Product: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Product ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Product name'
                    },
                    description: {
                        type: 'string',
                        description: 'Product description'
                    },
                    content: {
                        type: 'string',
                        description: 'Product content'
                    },
                    status: {
                        type: 'string',
                        description: 'Product status'
                    },
                    images: {
                        type: 'string',
                        description: 'Product images JSON'
                    },
                    sku: {
                        type: 'string',
                        description: 'Product SKU'
                    },
                    order: {
                        type: 'integer',
                        description: 'Product order'
                    },
                    quantity: {
                        type: 'integer',
                        description: 'Product quantity'
                    },
                    allow_checkout_when_out_of_stock: {
                        type: 'integer',
                        description: 'Allow checkout when out of stock'
                    },
                    with_storehouse_management: {
                        type: 'integer',
                        description: 'With storehouse management'
                    },
                    is_featured: {
                        type: 'integer',
                        description: 'Is featured product'
                    },
                    brand_id: {
                        type: 'integer',
                        description: 'Brand ID'
                    },
                    is_variation: {
                        type: 'integer',
                        description: 'Is product variation'
                    },
                    sale_type: {
                        type: 'integer',
                        description: 'Sale type'
                    },
                    price: {
                        type: 'number',
                        description: 'Product price'
                    },
                    sale_price: {
                        type: 'number',
                        description: 'Product sale price'
                    },
                    start_date: {
                        type: 'string',
                        format: 'date-time',
                        description: 'Sale start date'
                    },
                    end_date: {
                        type: 'string',
                        format: 'date-time',
                        description: 'Sale end date'
                    },
                    length: {
                        type: 'number',
                        description: 'Product length'
                    },
                    wide: {
                        type: 'number',
                        description: 'Product width'
                    },
                    height: {
                        type: 'number',
                        description: 'Product height'
                    },
                    weight: {
                        type: 'number',
                        description: 'Product weight'
                    },
                    tax_id: {
                        type: 'integer',
                        description: 'Tax ID'
                    },
                    views: {
                        type: 'integer',
                        description: 'Product views'
                    },
                    stock_status: {
                        type: 'string',
                        description: 'Stock status'
                    },
                    created_by_id: {
                        type: 'integer',
                        description: 'Created by ID'
                    },
                    created_by_type: {
                        type: 'string',
                        description: 'Created by type'
                    },
                    image: {
                        type: 'string',
                        description: 'Product main image'
                    },
                    product_type: {
                        type: 'string',
                        description: 'Product type'
                    },
                    barcode: {
                        type: 'string',
                        description: 'Product barcode'
                    },
                    cost_per_item: {
                        type: 'number',
                        description: 'Cost per item'
                    },
                    generate_license_code: {
                        type: 'integer',
                        description: 'Generate license code'
                    }
                }
            },
            ProductCategory: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Category ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Category name'
                    },
                    parent_id: {
                        type: 'integer',
                        description: 'Parent category ID'
                    },
                    description: {
                        type: 'string',
                        description: 'Category description'
                    },
                    status: {
                        type: 'string',
                        description: 'Category status'
                    },
                    order: {
                        type: 'integer',
                        description: 'Category order'
                    },
                    image: {
                        type: 'string',
                        description: 'Category image'
                    },
                    is_featured: {
                        type: 'integer',
                        description: 'Is featured category'
                    },
                    icon: {
                        type: 'string',
                        description: 'Category icon'
                    },
                    icon_image: {
                        type: 'string',
                        description: 'Category icon image'
                    },
                    children: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/ProductCategory'
                        }
                    }
                }
            },
            ProductCollection: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Collection ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Collection name'
                    },
                    slug: {
                        type: 'string',
                        description: 'Collection slug'
                    },
                    description: {
                        type: 'string',
                        description: 'Collection description'
                    },
                    image: {
                        type: 'string',
                        description: 'Collection image'
                    },
                    status: {
                        type: 'string',
                        description: 'Collection status'
                    },
                    is_featured: {
                        type: 'integer',
                        description: 'Is featured collection'
                    }
                }
            },
            ProductLabel: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Label ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Label name'
                    },
                    color: {
                        type: 'string',
                        description: 'Label color'
                    },
                    status: {
                        type: 'string',
                        description: 'Label status'
                    }
                }
            },
            ProductAttributeSet: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Attribute set ID'
                    },
                    title: {
                        type: 'string',
                        description: 'Attribute set title'
                    },
                    slug: {
                        type: 'string',
                        description: 'Attribute set slug'
                    },
                    display_layout: {
                        type: 'string',
                        description: 'Display layout'
                    },
                    is_searchable: {
                        type: 'integer',
                        description: 'Is searchable'
                    },
                    is_comparable: {
                        type: 'integer',
                        description: 'Is comparable'
                    },
                    is_use_in_product_listing: {
                        type: 'integer',
                        description: 'Use in product listing'
                    },
                    status: {
                        type: 'string',
                        description: 'Attribute set status'
                    },
                    order: {
                        type: 'integer',
                        description: 'Attribute set order'
                    },
                    use_image_from_product_variation: {
                        type: 'integer',
                        description: 'Use image from product variation'
                    }
                }
            },
            ProductAttribute: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Attribute ID'
                    },
                    attribute_set_id: {
                        type: 'integer',
                        description: 'Attribute set ID'
                    },
                    title: {
                        type: 'string',
                        description: 'Attribute title'
                    },
                    slug: {
                        type: 'string',
                        description: 'Attribute slug'
                    },
                    color: {
                        type: 'string',
                        description: 'Attribute color'
                    },
                    image: {
                        type: 'string',
                        description: 'Attribute image'
                    },
                    is_default: {
                        type: 'integer',
                        description: 'Is default attribute'
                    },
                    order: {
                        type: 'integer',
                        description: 'Attribute order'
                    }
                }
            },
            ProductTag: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Tag ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Tag name'
                    },
                    description: {
                        type: 'string',
                        description: 'Tag description'
                    },
                    status: {
                        type: 'string',
                        description: 'Tag status'
                    }
                }
            },
            ProductCrossSaleRelation: {
                type: 'object',
                properties: {
                    from_product_id: {
                        type: 'integer',
                        description: 'From product ID'
                    },
                    to_product_id: {
                        type: 'integer',
                        description: 'To product ID'
                    },
                    is_variant: {
                        type: 'integer',
                        description: 'Is variant flag'
                    },
                    price: {
                        type: 'number',
                        description: 'Cross-sale price'
                    },
                    price_type: {
                        type: 'string',
                        description: 'Price type (fixed/percent)'
                    },
                    apply_to_all_variations: {
                        type: 'integer',
                        description: 'Apply to all variations flag'
                    }
                }
            },
            ProductVariation: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Variation ID'
                    },
                    product_id: {
                        type: 'integer',
                        description: 'Product ID'
                    },
                    configurable_product_id: {
                        type: 'integer',
                        description: 'Configurable product ID'
                    },
                    is_default: {
                        type: 'integer',
                        description: 'Is default variation'
                    }
                }
            },
            ProductVariationItem: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Variation item ID'
                    },
                    attribute_id: {
                        type: 'integer',
                        description: 'Attribute ID'
                    },
                    variation_id: {
                        type: 'integer',
                        description: 'Variation ID'
                    }
                }
            },
            ProductOption: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Option ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Option name'
                    },
                    option_type: {
                        type: 'string',
                        description: 'Option type'
                    },
                    product_id: {
                        type: 'integer',
                        description: 'Product ID'
                    },
                    order: {
                        type: 'integer',
                        description: 'Option order'
                    },
                    required: {
                        type: 'integer',
                        description: 'Is required option'
                    }
                }
            },
            ProductOptionValue: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Option value ID'
                    },
                    option_id: {
                        type: 'integer',
                        description: 'Option ID'
                    },
                    option_value: {
                        type: 'string',
                        description: 'Option value'
                    },
                    affect_price: {
                        type: 'number',
                        description: 'Price affect'
                    },
                    order: {
                        type: 'integer',
                        description: 'Value order'
                    },
                    affect_type: {
                        type: 'integer',
                        description: 'Affect type (0=fixed, 1=percent)'
                    }
                }
            },
            Setting: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Setting ID'
                    },
                    key: {
                        type: 'string',
                        description: 'Setting key'
                    },
                    value: {
                        type: 'string',
                        description: 'Setting value'
                    }
                }
            },
            Widget: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Widget ID'
                    },
                    widget_id: {
                        type: 'string',
                        description: 'Widget identifier'
                    },
                    sidebar_id: {
                        type: 'string',
                        description: 'Sidebar identifier'
                    },
                    theme: {
                        type: 'string',
                        description: 'Widget theme'
                    },
                    position: {
                        type: 'integer',
                        description: 'Widget position'
                    },
                    data: {
                        type: 'string',
                        description: 'Widget data'
                    }
                }
            },
            SimpleSlider: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Slider ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Slider name'
                    },
                    key: {
                        type: 'string',
                        description: 'Slider key'
                    },
                    description: {
                        type: 'string',
                        description: 'Slider description'
                    },
                    status: {
                        type: 'string',
                        description: 'Slider status'
                    },
                    items: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/SimpleSliderItem'
                        }
                    }
                }
            },
            SimpleSliderItem: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Slider item ID'
                    },
                    simple_slider_id: {
                        type: 'integer',
                        description: 'Slider ID'
                    },
                    title: {
                        type: 'string',
                        description: 'Item title'
                    },
                    image: {
                        type: 'string',
                        description: 'Item image'
                    },
                    link: {
                        type: 'string',
                        description: 'Item link'
                    },
                    description: {
                        type: 'string',
                        description: 'Item description'
                    },
                    order: {
                        type: 'integer',
                        description: 'Item order'
                    }
                }
            },
            FaqCategory: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'Category ID'
                    },
                    name: {
                        type: 'string',
                        description: 'Category name'
                    },
                    order: {
                        type: 'integer',
                        description: 'Category order'
                    },
                    status: {
                        type: 'string',
                        description: 'Category status'
                    },
                    description: {
                        type: 'string',
                        description: 'Category description'
                    },
                    faqs: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/Faq'
                        }
                    }
                }
            },
            Faq: {
                type: 'object',
                properties: {
                    id: {
                        type: 'integer',
                        description: 'FAQ ID'
                    },
                    question: {
                        type: 'string',
                        description: 'FAQ question'
                    },
                    answer: {
                        type: 'string',
                        description: 'FAQ answer'
                    },
                    category_id: {
                        type: 'integer',
                        description: 'Category ID'
                    },
                    status: {
                        type: 'string',
                        description: 'FAQ status'
                    },
                    category: {
                        $ref: '#/components/schemas/FaqCategory'
                    }
                }
            },
            // ===============================
            // CREATION REQUEST SCHEMAS
            // ===============================
            LanguageCreation: {
                type: 'object',
                required: ['lang_name', 'lang_locale', 'lang_code'],
                properties: {
                    ref_key: {
                        type: 'string',
                        description: 'Unique reference key for this entity'
                    },
                    lang_name: {
                        type: 'string',
                        maxLength: 120,
                        example: 'English'
                    },
                    lang_locale: {
                        type: 'string',
                        maxLength: 20,
                        example: 'en_US'
                    },
                    lang_code: {
                        type: 'string',
                        maxLength: 20,
                        example: 'en'
                    },
                    lang_flag: {
                        type: 'string',
                        maxLength: 20,
                        nullable: true,
                        example: 'us.png'
                    },
                    lang_is_default: {
                        type: 'integer',
                        enum: [0, 1],
                        default: 0
                    },
                    lang_order: {
                        type: 'integer',
                        minimum: 0,
                        default: 0
                    },
                    lang_is_rtl: {
                        type: 'integer',
                        enum: [0, 1],
                        default: 0
                    }
                }
            },
            TagCreation: {
                type: 'object',
                required: ['name'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    name: {
                        type: 'string',
                        maxLength: 120
                    },
                    author_id: {
                        oneOf: [
                            {
                                type: 'integer',
                                minimum: 1,
                                nullable: true
                            },
                            {
                                $ref: '#/components/schemas/EntityReference'
                            }
                        ]
                    },
                    author_type: {
                        type: 'string',
                        maxLength: 255,
                        default: 'Botble\\ACL\\Models\\User'
                    },
                    description: {
                        type: 'string',
                        maxLength: 400,
                        default: ''
                    },
                    status: {
                        type: 'string',
                        enum: ['published', 'draft', 'pending'],
                        default: 'published'
                    }
                }
            },
            PostCreation: {
                type: 'object',
                required: ['name'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    name: {
                        type: 'string',
                        maxLength: 255
                    },
                    description: {
                        type: 'string',
                        maxLength: 400,
                        nullable: true
                    },
                    content: {
                        type: 'string',
                        nullable: true
                    },
                    status: {
                        type: 'string',
                        enum: ['published', 'draft', 'pending'],
                        default: 'published'
                    },
                    author_id: {
                        oneOf: [
                            {
                                type: 'integer',
                                minimum: 1,
                                nullable: true
                            },
                            {
                                $ref: '#/components/schemas/EntityReference'
                            }
                        ]
                    },
                    author_type: {
                        type: 'string',
                        maxLength: 255,
                        default: 'Botble\\ACL\\Models\\User'
                    },
                    is_featured: {
                        type: 'integer',
                        enum: [0, 1],
                        default: 0
                    },
                    image: {
                        type: 'string',
                        maxLength: 255,
                        nullable: true
                    },
                    format_type: {
                        type: 'string',
                        maxLength: 30,
                        nullable: true
                    },
                    tag_ids: {
                        type: 'array',
                        items: {
                            oneOf: [
                                {
                                    type: 'integer',
                                    minimum: 1
                                },
                                {
                                    $ref: '#/components/schemas/EntityReference'
                                }
                            ]
                        }
                    },
                    category_ids: {
                        type: 'array',
                        items: {
                            oneOf: [
                                {
                                    type: 'integer',
                                    minimum: 1
                                },
                                {
                                    $ref: '#/components/schemas/EntityReference'
                                }
                            ]
                        }
                    }
                }
            },
            TestimonialCreation: {
                type: 'object',
                required: ['name', 'content'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    name: {
                        type: 'string',
                        maxLength: 120
                    },
                    content: {
                        type: 'string'
                    },
                    image: {
                        type: 'string',
                        maxLength: 255,
                        nullable: true
                    },
                    company: {
                        type: 'string',
                        maxLength: 120,
                        nullable: true
                    },
                    status: {
                        type: 'string',
                        enum: ['published', 'draft', 'pending'],
                        default: 'published'
                    }
                }
            },
            TeamCreation: {
                type: 'object',
                required: ['name'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    name: {
                        type: 'string',
                        maxLength: 191
                    },
                    photo: {
                        type: 'string',
                        maxLength: 191,
                        nullable: true
                    },
                    title: {
                        type: 'string',
                        maxLength: 191,
                        nullable: true
                    },
                    location: {
                        type: 'string',
                        maxLength: 191,
                        nullable: true
                    },
                    socials: {
                        type: 'string',
                        maxLength: 191,
                        nullable: true
                    },
                    status: {
                        type: 'string',
                        enum: ['published', 'draft', 'pending'],
                        default: 'published'
                    },
                    content: {
                        type: 'string',
                        nullable: true
                    },
                    phone: {
                        type: 'string',
                        maxLength: 15,
                        nullable: true
                    },
                    email: {
                        type: 'string',
                        format: 'email',
                        maxLength: 255,
                        nullable: true
                    },
                    address: {
                        type: 'string',
                        maxLength: 255,
                        nullable: true
                    },
                    website: {
                        type: 'string',
                        format: 'uri',
                        maxLength: 255,
                        nullable: true
                    },
                    description: {
                        type: 'string',
                        maxLength: 400,
                        nullable: true
                    }
                }
            },
            CurrencyCreation: {
                type: 'object',
                required: ['title', 'symbol'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    title: {
                        type: 'string',
                        maxLength: 191
                    },
                    symbol: {
                        type: 'string',
                        maxLength: 10
                    },
                    is_prefix_symbol: {
                        type: 'integer',
                        enum: [0, 1],
                        default: 0
                    },
                    decimals: {
                        type: 'integer',
                        minimum: 0,
                        maximum: 8,
                        default: 0
                    },
                    order: {
                        type: 'integer',
                        minimum: 0,
                        default: 0
                    },
                    is_default: {
                        type: 'boolean',
                        default: false
                    },
                    exchange_rate: {
                        type: 'number',
                        minimum: 0,
                        exclusiveMinimum: true,
                        default: 1
                    }
                }
            },
            BrandCreation: {
                type: 'object',
                required: ['name'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    name: {
                        type: 'string',
                        maxLength: 191
                    },
                    description: {
                        type: 'string',
                        nullable: true
                    },
                    website: {
                        type: 'string',
                        maxLength: 255,
                        format: 'uri',
                        nullable: true
                    },
                    logo: {
                        type: 'string',
                        maxLength: 255,
                        nullable: true
                    },
                    status: {
                        type: 'string',
                        enum: ['published', 'draft', 'pending'],
                        default: 'published'
                    },
                    order: {
                        type: 'integer',
                        minimum: 0,
                        maximum: 255,
                        default: 0
                    },
                    is_featured: {
                        type: 'integer',
                        enum: [0, 1],
                        default: 0
                    }
                }
            },
            SettingCreation: {
                type: 'object',
                required: ['key'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    key: {
                        type: 'string',
                        maxLength: 255
                    },
                    value: {
                        type: 'string',
                        nullable: true
                    }
                }
            },
            FaqCategoryCreation: {
                type: 'object',
                required: ['name'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    name: {
                        type: 'string',
                        maxLength: 120
                    },
                    order: {
                        type: 'integer',
                        minimum: 0,
                        default: 0
                    },
                    status: {
                        type: 'string',
                        maxLength: 60,
                        default: 'published'
                    },
                    description: {
                        type: 'string',
                        maxLength: 300,
                        nullable: true
                    }
                }
            },
            ProductCategoryCreation: {
                type: 'object',
                required: ['name'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    name: {
                        type: 'string',
                        maxLength: 191
                    },
                    parent_id: {
                        oneOf: [
                            {
                                type: 'integer',
                                minimum: 0,
                                default: 0
                            },
                            {
                                $ref: '#/components/schemas/EntityReference'
                            }
                        ]
                    },
                    description: {
                        type: 'string',
                        nullable: true
                    },
                    status: {
                        type: 'string',
                        enum: ['published', 'draft', 'pending'],
                        default: 'published'
                    },
                    order: {
                        type: 'integer',
                        minimum: 0,
                        default: 0
                    },
                    image: {
                        type: 'string',
                        maxLength: 255,
                        nullable: true
                    },
                    is_featured: {
                        type: 'integer',
                        enum: [0, 1],
                        default: 0
                    },
                    icon: {
                        type: 'string',
                        maxLength: 191,
                        nullable: true
                    },
                    icon_image: {
                        type: 'string',
                        maxLength: 191,
                        nullable: true
                    }
                }
            },
            MenuCreation: {
                type: 'object',
                required: ['name'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    name: {
                        type: 'string',
                        maxLength: 120
                    },
                    slug: {
                        type: 'string',
                        maxLength: 120,
                        nullable: true
                    },
                    status: {
                        type: 'string',
                        maxLength: 60,
                        default: 'published'
                    }
                }
            },
            CategoryCreation: {
                type: 'object',
                required: ['name'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    name: {
                        type: 'string',
                        maxLength: 120
                    },
                    parent_id: {
                        oneOf: [
                            {
                                type: 'integer',
                                minimum: 0,
                                default: 0
                            },
                            {
                                $ref: '#/components/schemas/EntityReference'
                            }
                        ]
                    },
                    description: {
                        type: 'string',
                        maxLength: 400,
                        nullable: true
                    },
                    status: {
                        type: 'string',
                        maxLength: 60,
                        default: 'published'
                    },
                    author_id: {
                        oneOf: [
                            {
                                type: 'integer',
                                minimum: 1,
                                nullable: true
                            },
                            {
                                $ref: '#/components/schemas/EntityReference'
                            }
                        ]
                    },
                    author_type: {
                        type: 'string',
                        maxLength: 255,
                        default: 'Botble\\ACL\\Models\\User'
                    },
                    icon: {
                        type: 'string',
                        maxLength: 60,
                        nullable: true
                    },
                    order: {
                        type: 'integer',
                        minimum: 0,
                        default: 0
                    },
                    is_featured: {
                        type: 'integer',
                        enum: [0, 1],
                        default: 0
                    },
                    is_default: {
                        type: 'integer',
                        enum: [0, 1],
                        default: 0
                    }
                }
            },
            PageCreation: {
                type: 'object',
                required: ['name'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    name: {
                        type: 'string',
                        maxLength: 120
                    },
                    content: {
                        type: 'string',
                        nullable: true
                    },
                    user_id: {
                        oneOf: [
                            {
                                type: 'integer',
                                minimum: 1,
                                nullable: true
                            },
                            {
                                $ref: '#/components/schemas/EntityReference'
                            }
                        ]
                    },
                    image: {
                        type: 'string',
                        maxLength: 255,
                        nullable: true
                    },
                    template: {
                        type: 'string',
                        maxLength: 60,
                        nullable: true
                    },
                    description: {
                        type: 'string',
                        maxLength: 400,
                        nullable: true
                    },
                    status: {
                        type: 'string',
                        maxLength: 60,
                        default: 'published'
                    }
                }
            },
            AdCreation: {
                type: 'object',
                required: ['name', 'key'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    name: {
                        type: 'string',
                        maxLength: 255
                    },
                    expired_at: {
                        type: 'string',
                        format: 'date-time',
                        nullable: true
                    },
                    location: {
                        type: 'string',
                        maxLength: 120,
                        nullable: true
                    },
                    key: {
                        type: 'string',
                        maxLength: 120
                    },
                    image: {
                        type: 'string',
                        maxLength: 255,
                        nullable: true
                    },
                    url: {
                        type: 'string',
                        maxLength: 255,
                        nullable: true
                    },
                    clicked: {
                        type: 'integer',
                        minimum: 0,
                        default: 0
                    },
                    order: {
                        type: 'integer',
                        minimum: 0,
                        default: 0
                    },
                    status: {
                        type: 'string',
                        enum: ['published', 'draft', 'pending'],
                        default: 'published'
                    },
                    open_in_new_tab: {
                        type: 'boolean',
                        default: true
                    },
                    tablet_image: {
                        type: 'string',
                        maxLength: 255,
                        nullable: true
                    },
                    mobile_image: {
                        type: 'string',
                        maxLength: 255,
                        nullable: true
                    }
                }
            },
            AnnouncementCreation: {
                type: 'object',
                required: ['name', 'content'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    name: {
                        type: 'string',
                        maxLength: 191
                    },
                    content: {
                        type: 'string'
                    },
                    has_action: {
                        type: 'boolean',
                        default: false
                    },
                    action_label: {
                        type: 'string',
                        maxLength: 60,
                        nullable: true
                    },
                    action_url: {
                        type: 'string',
                        maxLength: 400,
                        nullable: true
                    },
                    action_open_new_tab: {
                        type: 'boolean',
                        default: false
                    },
                    dismissible: {
                        type: 'boolean',
                        default: false
                    },
                    start_date: {
                        type: 'string',
                        format: 'date-time',
                        nullable: true
                    },
                    end_date: {
                        type: 'string',
                        format: 'date-time',
                        nullable: true
                    },
                    is_active: {
                        type: 'boolean',
                        default: true
                    }
                }
            },
            ProductCreation: {
                type: 'object',
                required: ['name'],
                properties: {
                    ref_key: {
                        type: 'string'
                    },
                    name: {
                        type: 'string',
                        maxLength: 191
                    },
                    description: {
                        type: 'string',
                        nullable: true
                    },
                    content: {
                        type: 'string',
                        nullable: true
                    },
                    status: {
                        type: 'string',
                        enum: ['published', 'draft', 'pending'],
                        default: 'published'
                    },
                    images: {
                        type: 'string',
                        nullable: true
                    },
                    sku: {
                        type: 'string',
                        maxLength: 191,
                        nullable: true
                    },
                    order: {
                        type: 'integer',
                        minimum: 0,
                        default: 0
                    },
                    quantity: {
                        type: 'integer',
                        minimum: 0,
                        nullable: true
                    },
                    allow_checkout_when_out_of_stock: {
                        type: 'integer',
                        enum: [0, 1],
                        default: 0
                    },
                    with_storehouse_management: {
                        type: 'integer',
                        enum: [0, 1],
                        default: 0
                    },
                    is_featured: {
                        type: 'integer',
                        enum: [0, 1],
                        default: 0
                    },
                    brand_id: {
                        oneOf: [
                            {
                                type: 'integer',
                                minimum: 1,
                                nullable: true
                            },
                            {
                                $ref: '#/components/schemas/EntityReference'
                            }
                        ]
                    },
                    is_variation: {
                        type: 'integer',
                        enum: [0, 1],
                        default: 0
                    },
                    sale_type: {
                        type: 'integer',
                        minimum: 0,
                        default: 0
                    },
                    price: {
                        type: 'number',
                        minimum: 0,
                        nullable: true
                    },
                    sale_price: {
                        type: 'number',
                        minimum: 0,
                        nullable: true
                    },
                    start_date: {
                        type: 'string',
                        format: 'date-time',
                        nullable: true
                    },
                    end_date: {
                        type: 'string',
                        format: 'date-time',
                        nullable: true
                    },
                    length: {
                        type: 'number',
                        minimum: 0,
                        nullable: true
                    },
                    wide: {
                        type: 'number',
                        minimum: 0,
                        nullable: true
                    },
                    height: {
                        type: 'number',
                        minimum: 0,
                        nullable: true
                    },
                    weight: {
                        type: 'number',
                        minimum: 0,
                        nullable: true
                    },
                    tax_id: {
                        oneOf: [
                            {
                                type: 'integer',
                                minimum: 1,
                                nullable: true
                            },
                            {
                                $ref: '#/components/schemas/EntityReference'
                            }
                        ]
                    },
                    views: {
                        type: 'integer',
                        minimum: 0,
                        default: 0
                    },
                    stock_status: {
                        type: 'string',
                        enum: ['in_stock', 'out_of_stock', 'on_backorder'],
                        default: 'in_stock'
                    },
                    created_by_id: {
                        type: 'integer',
                        minimum: 0,
                        default: 0
                    },
                    created_by_type: {
                        type: 'string',
                        maxLength: 255,
                        default: 'Botble\\ACL\\Models\\User'
                    },
                    image: {
                        type: 'string',
                        maxLength: 255,
                        nullable: true
                    },
                    product_type: {
                        type: 'string',
                        enum: ['physical', 'digital'],
                        default: 'physical'
                    },
                    barcode: {
                        type: 'string',
                        maxLength: 50,
                        nullable: true
                    },
                    cost_per_item: {
                        type: 'number',
                        minimum: 0,
                        nullable: true
                    },
                    generate_license_code: {
                        type: 'integer',
                        enum: [0, 1],
                        default: 0
                    },
                    store_id: {
                        oneOf: [
                            {
                                type: 'integer',
                                minimum: 1,
                                nullable: true
                            },
                            {
                                $ref: '#/components/schemas/EntityReference'
                            }
                        ]
                    },
                    approved_by: {
                        type: 'integer',
                        minimum: 0,
                        default: 0
                    }
                }
            },
            // ===============================
            // BULK CREATION SCHEMAS
            // ===============================
            BulkCreationRequest: {
                type: 'object',
                minProperties: 1,
                properties: {
                    languages: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/LanguageCreation'
                        }
                    },
                    tags: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/TagCreation'
                        }
                    },
                    posts: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/PostCreation'
                        }
                    },
                    testimonials: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/TestimonialCreation'
                        }
                    },
                    teams: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/TeamCreation'
                        }
                    },
                    currencies: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/CurrencyCreation'
                        }
                    },
                    brands: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/BrandCreation'
                        }
                    },
                    settings: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/SettingCreation'
                        }
                    },
                    faq_categories: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/FaqCategoryCreation'
                        }
                    },
                    product_categories: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/ProductCategoryCreation'
                        }
                    },
                    menus: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/MenuCreation'
                        }
                    },
                    categories: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/CategoryCreation'
                        }
                    },
                    pages: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/PageCreation'
                        }
                    },
                    ads: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/AdCreation'
                        }
                    },
                    products: {
                        type: 'array',
                        items: {
                            $ref: '#/components/schemas/ProductCreation'
                        }
                    },
                    announcements: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                ref_key: {
                                    type: 'string'
                                }
                            },
                            additionalProperties: true
                        }
                    },
                    widgets: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                ref_key: {
                                    type: 'string'
                                }
                            },
                            additionalProperties: true
                        }
                    },
                    simple_sliders: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                ref_key: {
                                    type: 'string'
                                }
                            },
                            additionalProperties: true
                        }
                    },
                    product_collections: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                ref_key: {
                                    type: 'string'
                                }
                            },
                            additionalProperties: true
                        }
                    },
                    product_labels: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                ref_key: {
                                    type: 'string'
                                }
                            },
                            additionalProperties: true
                        }
                    },
                    product_tags: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                ref_key: {
                                    type: 'string'
                                }
                            },
                            additionalProperties: true
                        }
                    },
                    menu_nodes: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                ref_key: {
                                    type: 'string'
                                }
                            },
                            additionalProperties: true
                        }
                    },
                    simple_slider_items: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                ref_key: {
                                    type: 'string'
                                }
                            },
                            additionalProperties: true
                        }
                    },
                    faqs: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                ref_key: {
                                    type: 'string'
                                }
                            },
                            additionalProperties: true
                        }
                    },
                    product_options: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                ref_key: {
                                    type: 'string'
                                }
                            },
                            additionalProperties: true
                        }
                    },
                    product_variations: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                ref_key: {
                                    type: 'string'
                                }
                            },
                            additionalProperties: true
                        }
                    },
                    product_cross_sales: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                ref_key: {
                                    type: 'string'
                                }
                            },
                            additionalProperties: true
                        }
                    },
                    slugs: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                ref_key: {
                                    type: 'string'
                                }
                            },
                            additionalProperties: true
                        }
                    }
                }
            },
            BulkCreationResponse: {
                type: 'object',
                properties: {
                    success: {
                        type: 'boolean',
                        description: 'Whether all operations were successful'
                    },
                    created_entities: {
                        type: 'object',
                        description: 'Created entities grouped by type',
                        additionalProperties: {
                            type: 'array',
                            items: {
                                type: 'object'
                            }
                        }
                    },
                    errors: {
                        type: 'array',
                        items: {
                            type: 'string'
                        },
                        description: 'List of errors that occurred during creation'
                    }
                }
            },
            // ===============================
            // STANDARD RESPONSE SCHEMAS
            // ===============================
            Error: {
                type: 'object',
                properties: {
                    status: {
                        type: 'string',
                        description: 'Error status'
                    },
                    message: {
                        type: 'string',
                        description: 'Error message'
                    }
                }
            },
            Success: {
                type: 'object',
                properties: {
                    status: {
                        type: 'string',
                        description: 'Success status'
                    },
                    data: {
                        type: 'object',
                        description: 'Response data'
                    },
                    message: {
                        type: 'string',
                        description: 'Success message'
                    }
                }
            }
        },
        responses: {
            NotFound: {
                description: 'The specified resource was not found',
                content: {
                    'application/json': {
                        schema: {
                            $ref: '#/components/schemas/Error'
                        }
                    }
                }
            },
            BadRequest: {
                description: 'The request is invalid',
                content: {
                    'application/json': {
                        schema: {
                            $ref: '#/components/schemas/Error'
                        }
                    }
                }
            }
        }
    },
    tags: [
        {
            name: 'Bulk Operations',
            description: 'Bulk creation and management operations'
        },
        {
            name: 'Languages',
            description: 'Language management'
        },
        {
            name: 'Tags',
            description: 'Tag management'
        },
        {
            name: 'Posts',
            description: 'Post management'
        },
        {
            name: 'Testimonials',
            description: 'Testimonial management'
        },
        {
            name: 'Teams',
            description: 'Team member management'
        },
        {
            name: 'Menus',
            description: 'Menu management'
        },
        {
            name: 'MenuNodes',
            description: 'Menu node management'
        },
        {
            name: 'Categories',
            description: 'Category management'
        },
        {
            name: 'Pages',
            description: 'Page management'
        },
        {
            name: 'Slugs',
            description: 'Slug management'
        },
        {
            name: 'Ads',
            description: 'Advertisement management'
        },
        {
            name: 'Announcements',
            description: 'Announcement management'
        },
        {
            name: 'Brands',
            description: 'Brand management'
        },
        {
            name: 'Currencies',
            description: 'Currency management'
        },
        {
            name: 'Products',
            description: 'Product management'
        },
        {
            name: 'ProductCategories',
            description: 'Product category management'
        },
        {
            name: 'ProductCollections',
            description: 'Product collection management'
        },
        {
            name: 'ProductLabels',
            description: 'Product label management'
        },
        {
            name: 'ProductTags',
            description: 'Product tag management'
        },
        {
            name: 'ProductOptions',
            description: 'Product option management'
        },
        {
            name: 'ProductVariations',
            description: 'Product variation management'
        },
        {
            name: 'ProductCrossSales',
            description: 'Product cross-sale management'
        },
        {
            name: 'Settings',
            description: 'Settings management'
        },
        {
            name: 'Widgets',
            description: 'Widget management'
        },
        {
            name: 'SimpleSliders',
            description: 'Simple slider management'
        },
        {
            name: 'FaqCategories',
            description: 'FAQ category management'
        },
        {
            name: 'Faqs',
            description: 'FAQ management'
        }
    ]
};
const options = {
    swaggerDefinition,
    apis: ['./src/controllers/*.ts'], // Path to the API docs
};
const swaggerSpec = (0, swagger_jsdoc_1.default)(options);
exports.default = swaggerSpec;
