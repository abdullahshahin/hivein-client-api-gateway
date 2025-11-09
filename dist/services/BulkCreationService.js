"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = require("../config/database");
// Import all services
const MenuService_1 = __importDefault(require("./MenuService"));
const MenuNodeService_1 = __importDefault(require("./MenuNodeService"));
const CategoryService_1 = __importDefault(require("./CategoryService"));
const PageService_1 = __importDefault(require("./PageService"));
const SlugService_1 = __importDefault(require("./SlugService"));
const AdService_1 = __importDefault(require("./AdService"));
const AnnouncementService_1 = __importDefault(require("./AnnouncementService"));
const BrandService_1 = __importDefault(require("./BrandService"));
const CurrencyService_1 = __importDefault(require("./CurrencyService"));
const SettingService_1 = __importDefault(require("./SettingService"));
const WidgetService_1 = __importDefault(require("./WidgetService"));
const SimpleSliderService_1 = __importDefault(require("./SimpleSliderService"));
const SimpleSliderItemService_1 = __importDefault(require("./SimpleSliderItemService"));
const FaqCategoryService_1 = __importDefault(require("./FaqCategoryService"));
const FaqService_1 = __importDefault(require("./FaqService"));
const ProductCategoryService_1 = __importDefault(require("./ProductCategoryService"));
const ProductCollectionService_1 = __importDefault(require("./ProductCollectionService"));
const ProductService_1 = __importDefault(require("./ProductService"));
const ProductCrossSaleService_1 = __importDefault(require("./ProductCrossSaleService"));
const ProductLabelService_1 = __importDefault(require("./ProductLabelService"));
const ProductOptionService_1 = __importDefault(require("./ProductOptionService"));
const ProductTagService_1 = __importDefault(require("./ProductTagService"));
const ProductVariationService_1 = __importDefault(require("./ProductVariationService"));
const LanguageService_1 = __importDefault(require("./LanguageService"));
const TagService_1 = __importDefault(require("./TagService"));
const PostService_1 = __importDefault(require("./PostService"));
const TestimonialService_1 = __importDefault(require("./TestimonialService"));
const TeamService_1 = __importDefault(require("./TeamService"));
const UnsplashService_1 = __importDefault(require("./UnsplashService"));
class BulkCreationService {
    /**
     * Create multiple entities in the correct dependency order
     */
    async createBulk(data) {
        const transaction = await database_1.sequelize.transaction();
        try {
            const createdEntities = {
                currencies: new Map(),
                brands: new Map(),
                settings: new Map(),
                faq_categories: new Map(),
                product_categories: new Map(),
                menus: new Map(),
                categories: new Map(),
                pages: new Map(),
                ads: new Map(),
                announcements: new Map(),
                widgets: new Map(),
                simple_sliders: new Map(),
                simple_sliders_by_key: new Map(),
                product_collections: new Map(),
                product_labels: new Map(),
                product_tags: new Map(),
                menu_nodes: new Map(),
                simple_slider_items: new Map(),
                faqs: new Map(),
                products: new Map(),
                product_options: new Map(),
                product_variations: new Map(),
                product_cross_sales: new Map(),
                slugs: new Map(),
                languages: new Map(),
                tags: new Map(),
                posts: new Map(),
                testimonials: new Map(),
                teams: new Map(),
                product_relations: new Map(),
                media_files: new Map()
            };
            const response = {
                success: true,
                created_entities: {},
                errors: []
            };
            // Phase 1: Independent entities
            await this.createImages(data.media_files || [], createdEntities, response);
            await this.createLanguages(data.languages || [], createdEntities, response);
            await this.createCurrencies(data.currencies || [], createdEntities, response);
            await this.createBrands(data.brands || [], createdEntities, response);
            await this.createFaqCategories(data.faq_categories || [], createdEntities, response);
            await this.createProductCategories(data.product_categories || [], createdEntities, response);
            await this.createMenus(data.menus || [], createdEntities, response);
            // Phase 2: Basic dependent entities
            await this.createCategories(data.categories || [], createdEntities, response);
            await this.createAds(data.ads || [], createdEntities, response);
            await this.createAnnouncements(data.announcements || [], createdEntities, response);
            await this.createWidgets(data.widgets || [], createdEntities, response);
            await this.createSimpleSliders(data.simple_sliders || [], createdEntities, response);
            await this.createSimpleSliderItems(data.simple_slider_items || [], createdEntities, response);
            await this.createProductCollections(data.product_collections || [], createdEntities, response);
            await this.createProductLabels(data.product_labels || [], createdEntities, response);
            await this.createProductTags(data.product_tags || [], createdEntities, response);
            await this.createTags(data.tags || [], createdEntities, response);
            await this.createTestimonials(data.testimonials || [], createdEntities, response);
            await this.createTeams(data.teams || [], createdEntities, response);
            await this.createFaqs(data.faqs || [], createdEntities, response);
            // Phase 6: Posts (depend on tags and categories)
            await this.createPosts(data.posts || [], createdEntities, response);
            // Phase 4: Products
            await this.createProducts(data.products || [], createdEntities, response);
            // Phase 5: Product dependent entities
            await this.createProductOptions(data.product_options || [], createdEntities, response);
            await this.createProductVariations(data.product_variations || [], createdEntities, response);
            await this.createProductCrossSales(data.product_cross_sales || [], createdEntities, response);
            await this.createProductRelations(data.product_relations || [], createdEntities, response);
            await this.createPages(data.pages || [], createdEntities, response);
            await this.createSettings(data.settings || [], createdEntities, response);
            // Phase 3: Hierarchical dependent entities
            await this.createMenuNodes(data.menu_nodes || [], createdEntities, response);
            // Phase 7: Slugs (reference other entities)
            await this.createSlugs(data.slugs || [], createdEntities, response);
            await transaction.commit();
            return response;
        }
        catch (error) {
            await transaction.rollback();
            throw new Error(`Bulk creation failed: ${error.message}`);
        }
    }
    resolveReference(reference, entityMap) {
        if (typeof reference === 'object' && reference !== null && reference.ref_type && reference.ref_key) {
            const entityType = reference.ref_type;
            const entityId = entityMap[entityType]?.get(reference.ref_key);
            if (entityId === undefined) {
                throw new Error(`Reference not found: ${reference.ref_type}:${reference.ref_key}`);
            }
            return entityId;
        }
        return reference;
    }
    processEntityData(data, entityMap) {
        // Handle null or undefined
        if (data === null || data === undefined) {
            return data;
        }
        const processed = { ...data };
        if (this.isReferenceObject(processed)) {
            return this.resolveReference(processed, entityMap);
        }
        // Process regular object - recursively process all properties
        for (const [key, value] of Object.entries(data)) {
            if (value != null && this.isReferenceObject(value)) {
                processed[key] = this.resolveReference(value, entityMap);
            }
            else if (value != null && !this.isReferenceObject(value) && Array.isArray(value) && value.length > 0) {
                processed[key] = value.map(item => this.processEntityData(item, entityMap));
            }
            else if (value != null && typeof value === 'object' && !this.isReferenceObject(value) && Object.keys(value).length > 0) {
                processed[key] = this.processEntityData(value, entityMap);
            }
            else
                processed[key] = value;
        }
        return processed;
    }
    // Helper method to check if an object is a reference object
    isReferenceObject(obj) {
        return obj &&
            typeof obj === 'object' &&
            'ref_type' in obj &&
            'ref_key' in obj &&
            Object.keys(obj).length === 2; // Ensures it only has these two properties
    }
    // New entity creation methods
    async createImages(images, entityMap, response) {
        const mediaOptions = {
            shouldAutoSave: true,
            user_id: 1,
            folder_id: 0,
            size: 'regular',
            filename_prefix: "",
            search_context: "initial search"
        };
        const created = [];
        for (const image of images) {
            try {
                const processedData = this.processEntityData(image, entityMap);
                const { ref_key, ...createData } = processedData;
                const result = UnsplashService_1.default.searchPhotos(createData, mediaOptions);
                created.push(result);
                if (ref_key) {
                    entityMap.media_files.set(ref_key, (await result).mediaStore.saved_files.map(i => i.url)[0]);
                }
            }
            catch (error) {
                response.errors.push(`Media File(s) creation failed: ${error.message}`);
            }
        }
    }
    async createLanguages(languages, entityMap, response) {
        const created = [];
        for (const languageData of languages) {
            try {
                const processedData = this.processEntityData(languageData, entityMap);
                const { ref_key, ...createData } = processedData;
                const language = await LanguageService_1.default.createLanguage(createData);
                created.push(language);
                if (ref_key) {
                    entityMap.languages.set(ref_key, language.lang_id);
                }
            }
            catch (error) {
                response.errors.push(`Language creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.languages = created;
        }
    }
    async createTags(tags, entityMap, response) {
        const created = [];
        for (const tagData of tags) {
            try {
                const processedData = this.processEntityData(tagData, entityMap);
                const { ref_key, ...createData } = processedData;
                const tag = await TagService_1.default.createTag(createData);
                created.push(tag);
                if (ref_key) {
                    entityMap.tags.set(ref_key, tag.id);
                }
            }
            catch (error) {
                response.errors.push(`Tag creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.tags = created;
        }
    }
    async createTestimonials(testimonials, entityMap, response) {
        const created = [];
        for (const testimonialData of testimonials) {
            try {
                const processedData = this.processEntityData(testimonialData, entityMap);
                const { ref_key, ...createData } = processedData;
                const testimonial = await TestimonialService_1.default.createTestimonial(createData);
                created.push(testimonial);
                if (ref_key) {
                    entityMap.testimonials.set(ref_key, testimonial.id);
                }
            }
            catch (error) {
                response.errors.push(`Testimonial creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.testimonials = created;
        }
    }
    async createTeams(teams, entityMap, response) {
        const created = [];
        for (const teamData of teams) {
            try {
                const processedData = this.processEntityData(teamData, entityMap);
                const { ref_key, ...createData } = processedData;
                const team = await TeamService_1.default.createTeamMember(createData);
                created.push(team);
                if (ref_key) {
                    entityMap.teams.set(ref_key, team.id);
                }
            }
            catch (error) {
                response.errors.push(`Team creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.teams = created;
        }
    }
    async createPosts(posts, entityMap, response) {
        const created = [];
        for (const postData of posts) {
            try {
                const processedData = this.processEntityData(postData, entityMap);
                const { ref_key, ...createData } = processedData;
                // Handle tag_ids and category_ids arrays with potential references
                if (createData.tag_ids) {
                    createData.tag_ids = createData.tag_ids.map((tagId) => this.resolveReference(tagId, entityMap));
                }
                if (createData.category_ids) {
                    createData.category_ids = createData.category_ids.map((categoryId) => this.resolveReference(categoryId, entityMap));
                }
                const post = await PostService_1.default.createPost(createData);
                created.push(post);
                if (ref_key) {
                    entityMap.posts.set(ref_key, post.id);
                }
            }
            catch (error) {
                response.errors.push(`Post creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.posts = created;
        }
    }
    // Existing entity creation methods (unchanged)
    async createCurrencies(currencies, entityMap, response) {
        const created = [];
        for (const currencyData of currencies) {
            try {
                const processedData = this.processEntityData(currencyData, entityMap);
                const { ref_key, ...createData } = processedData;
                const currency = await CurrencyService_1.default.createCurrency(createData);
                created.push(currency);
                if (ref_key) {
                    entityMap.currencies.set(ref_key, currency.id);
                }
            }
            catch (error) {
                response.errors.push(`Currency creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.currencies = created;
        }
    }
    async createBrands(brands, entityMap, response) {
        const created = [];
        for (const brandData of brands) {
            try {
                const processedData = this.processEntityData(brandData, entityMap);
                const { ref_key, ...createData } = processedData;
                const brand = await BrandService_1.default.createBrand(createData);
                created.push(brand);
                if (ref_key) {
                    entityMap.brands.set(ref_key, brand.id);
                }
            }
            catch (error) {
                response.errors.push(`Brand creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.brands = created;
        }
    }
    async createSettings(settings, entityMap, response) {
        const created = [];
        for (const settingData of settings) {
            try {
                const processedData = this.processEntityData(settingData, entityMap);
                const { ref_key, ...createData } = processedData;
                const setting = await SettingService_1.default.createSetting(createData);
                created.push(setting);
                if (ref_key) {
                    entityMap.settings.set(ref_key, setting.id);
                }
            }
            catch (error) {
                response.errors.push(`Setting creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.settings = created;
        }
    }
    async createFaqCategories(faqCategories, entityMap, response) {
        const created = [];
        for (const categoryData of faqCategories) {
            try {
                const processedData = this.processEntityData(categoryData, entityMap);
                const { ref_key, ...createData } = processedData;
                const category = await FaqCategoryService_1.default.createCategory(createData);
                created.push(category);
                if (ref_key) {
                    entityMap.faq_categories.set(ref_key, category.id);
                }
            }
            catch (error) {
                response.errors.push(`FAQ Category creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.faq_categories = created;
        }
    }
    async createProductCategories(productCategories, entityMap, response) {
        const created = [];
        for (const categoryData of productCategories) {
            try {
                const processedData = this.processEntityData(categoryData, entityMap);
                const { ref_key, ...createData } = processedData;
                const category = await ProductCategoryService_1.default.createCategory(createData);
                created.push(category);
                if (ref_key) {
                    entityMap.product_categories.set(ref_key, category.id);
                }
            }
            catch (error) {
                response.errors.push(`Product Category creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.product_categories = created;
        }
    }
    async createMenus(menus, entityMap, response) {
        const created = [];
        for (const menuData of menus) {
            try {
                const processedData = this.processEntityData(menuData, entityMap);
                const { ref_key, ...createData } = processedData;
                const menu = await MenuService_1.default.createMenu(createData);
                created.push(menu);
                if (ref_key) {
                    entityMap.menus.set(ref_key, menu.id);
                }
            }
            catch (error) {
                response.errors.push(`Menu creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.menus = created;
        }
    }
    async createCategories(categories, entityMap, response) {
        const created = [];
        for (const categoryData of categories) {
            try {
                const processedData = this.processEntityData(categoryData, entityMap);
                const { ref_key, ...createData } = processedData;
                const category = await CategoryService_1.default.createCategory(createData);
                created.push(category);
                if (ref_key) {
                    entityMap.categories.set(ref_key, category.id);
                }
            }
            catch (error) {
                response.errors.push(`Category creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.categories = created;
        }
    }
    async createPages(pages, entityMap, response) {
        const created = [];
        for (const pageData of pages) {
            try {
                const processedData = this.processEntityData(pageData, entityMap);
                const { ref_key, ...createData } = processedData;
                const page = await PageService_1.default.createPage(createData);
                created.push(page);
                if (ref_key) {
                    entityMap.pages.set(ref_key, page.id);
                }
            }
            catch (error) {
                response.errors.push(`Page creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.pages = created;
        }
    }
    async createAds(ads, entityMap, response) {
        const created = [];
        for (const adData of ads) {
            try {
                const processedData = this.processEntityData(adData, entityMap);
                const { ref_key, ...createData } = processedData;
                const ad = await AdService_1.default.createAd(createData);
                created.push(ad);
                if (ref_key) {
                    entityMap.ads.set(ref_key, ad.key);
                }
            }
            catch (error) {
                response.errors.push(`Ad creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.ads = created;
        }
    }
    async createAnnouncements(announcements, entityMap, response) {
        const created = [];
        for (const announcementData of announcements) {
            try {
                const processedData = this.processEntityData(announcementData, entityMap);
                const { ref_key, ...createData } = processedData;
                const announcement = await AnnouncementService_1.default.createAnnouncement(createData);
                created.push(announcement);
                if (ref_key) {
                    entityMap.announcements.set(ref_key, announcement.id);
                }
            }
            catch (error) {
                response.errors.push(`Announcement creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.announcements = created;
        }
    }
    async createWidgets(widgets, entityMap, response) {
        const created = [];
        for (const widgetData of widgets) {
            try {
                const processedData = this.processEntityData(widgetData, entityMap);
                const { ref_key, ...createData } = processedData;
                const widget = await WidgetService_1.default.createWidget(createData);
                created.push(widget);
                if (ref_key) {
                    entityMap.widgets.set(ref_key, widget.id);
                }
            }
            catch (error) {
                response.errors.push(`Widget creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.widgets = created;
        }
    }
    async createSimpleSliders(sliders, entityMap, response) {
        const created = [];
        for (const sliderData of sliders) {
            try {
                const processedData = this.processEntityData(sliderData, entityMap);
                const { ref_key, ...createData } = processedData;
                const slider = await SimpleSliderService_1.default.createSlider(createData);
                created.push(slider);
                if (ref_key) {
                    entityMap.simple_sliders_by_key.set(ref_key, slider.key);
                    entityMap.simple_sliders.set(ref_key, slider.id);
                }
            }
            catch (error) {
                response.errors.push(`Simple Slider creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.simple_sliders = created;
        }
    }
    async createProductCollections(collections, entityMap, response) {
        const created = [];
        for (const collectionData of collections) {
            try {
                const processedData = this.processEntityData(collectionData, entityMap);
                const { ref_key, ...createData } = processedData;
                const collection = await ProductCollectionService_1.default.createCollection(createData);
                created.push(collection);
                if (ref_key) {
                    entityMap.product_collections.set(ref_key, collection.id);
                }
            }
            catch (error) {
                response.errors.push(`Product Collection creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.product_collections = created;
        }
    }
    async createProductLabels(labels, entityMap, response) {
        const created = [];
        for (const labelData of labels) {
            try {
                const processedData = this.processEntityData(labelData, entityMap);
                const { ref_key, ...createData } = processedData;
                const label = await ProductLabelService_1.default.createLabel(createData);
                created.push(label);
                if (ref_key) {
                    entityMap.product_labels.set(ref_key, label.id);
                }
            }
            catch (error) {
                response.errors.push(`Product Label creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.product_labels = created;
        }
    }
    async createProductTags(tags, entityMap, response) {
        const created = [];
        for (const tagData of tags) {
            try {
                const processedData = this.processEntityData(tagData, entityMap);
                const { ref_key, ...createData } = processedData;
                const tag = await ProductTagService_1.default.createTag(createData);
                created.push(tag);
                if (ref_key) {
                    entityMap.product_tags.set(ref_key, tag.id);
                }
            }
            catch (error) {
                response.errors.push(`Product Tag creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.product_tags = created;
        }
    }
    async createMenuNodes(menuNodes, entityMap, response) {
        const created = [];
        for (const nodeData of menuNodes) {
            try {
                const processedData = this.processEntityData(nodeData, entityMap);
                const { ref_key, ...createData } = processedData;
                const node = await MenuNodeService_1.default.createNode(createData);
                created.push(node);
                if (ref_key) {
                    entityMap.menu_nodes.set(ref_key, node.id);
                }
            }
            catch (error) {
                response.errors.push(`Menu Node creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.menu_nodes = created;
        }
    }
    async createSimpleSliderItems(items, entityMap, response) {
        const created = [];
        for (const itemData of items) {
            try {
                const processedData = this.processEntityData(itemData, entityMap);
                const { ref_key, ...createData } = processedData;
                const item = await SimpleSliderItemService_1.default.createItem(createData);
                created.push(item);
                if (ref_key) {
                    entityMap.simple_slider_items.set(ref_key, item.id);
                }
            }
            catch (error) {
                response.errors.push(`Simple Slider Item creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.simple_slider_items = created;
        }
    }
    async createFaqs(faqs, entityMap, response) {
        const created = [];
        for (const faqData of faqs) {
            try {
                const processedData = this.processEntityData(faqData, entityMap);
                const { ref_key, ...createData } = processedData;
                const faq = await FaqService_1.default.createFaq(createData);
                created.push(faq);
                if (ref_key) {
                    entityMap.faqs.set(ref_key, faq.id);
                }
            }
            catch (error) {
                response.errors.push(`FAQ creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.faqs = created;
        }
    }
    async createProducts(products, entityMap, response) {
        const created = [];
        for (const productData of products) {
            try {
                const processedData = this.processEntityData(productData, entityMap);
                const { ref_key, ...createData } = processedData;
                const product = await ProductService_1.default.createProduct(createData);
                created.push(product);
                if (ref_key) {
                    entityMap.products.set(ref_key, product.id);
                }
            }
            catch (error) {
                response.errors.push(`Product creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.products = created;
        }
    }
    async createProductOptions(options, entityMap, response) {
        const created = [];
        for (const optionData of options) {
            try {
                const processedData = this.processEntityData(optionData, entityMap);
                const { ref_key, ...createData } = processedData;
                const option = await ProductOptionService_1.default.createOption(createData);
                created.push(option);
                if (ref_key) {
                    entityMap.product_options.set(ref_key, option.id);
                }
            }
            catch (error) {
                response.errors.push(`Product Option creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.product_options = created;
        }
    }
    async createProductVariations(variations, entityMap, response) {
        const created = [];
        for (const variationData of variations) {
            try {
                const processedData = this.processEntityData(variationData, entityMap);
                const { ref_key, ...createData } = processedData;
                const variation = await ProductVariationService_1.default.createVariation(createData);
                created.push(variation);
                if (ref_key) {
                    entityMap.product_variations.set(ref_key, variation.id);
                }
            }
            catch (error) {
                response.errors.push(`Product Variation creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.product_variations = created;
        }
    }
    async createProductCrossSales(crossSales, entityMap, response) {
        const created = [];
        for (const crossSaleData of crossSales) {
            try {
                const processedData = this.processEntityData(crossSaleData, entityMap);
                const { ref_key, ...createData } = processedData;
                const crossSale = await ProductCrossSaleService_1.default.createCrossSale(createData);
                created.push(crossSale);
                if (ref_key) {
                    entityMap.product_cross_sales.set(ref_key, crossSale.from_product_id);
                }
            }
            catch (error) {
                response.errors.push(`Product Cross Sale creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.product_cross_sales = created;
        }
    }
    async createProductRelations(relations, entityMap, response) {
        const created = [];
        for (const relationData of relations) {
            try {
                const processedData = this.processEntityData(relationData, entityMap);
                const { ref_key, ...createData } = processedData;
                // Resolve product_id reference
                const productId = this.resolveReference(createData.product_id, entityMap);
                // Process category relations
                if (createData.product_category_ids && createData.product_category_ids.length > 0) {
                    const categoryIds = createData.product_category_ids.map((categoryId) => this.resolveReference(categoryId, entityMap));
                    await ProductService_1.default.updateProductCategories(productId, categoryIds);
                }
                // Process collection relations
                if (createData.product_collection_ids && createData.product_collection_ids.length > 0) {
                    const collectionIds = createData.product_collection_ids.map((collectionId) => this.resolveReference(collectionId, entityMap));
                    await ProductService_1.default.updateProductCollections(productId, collectionIds);
                }
                // Process label relations
                if (createData.product_label_ids && createData.product_label_ids.length > 0) {
                    const labelIds = createData.product_label_ids.map((labelId) => this.resolveReference(labelId, entityMap));
                    await ProductService_1.default.updateProductLabels(productId, labelIds);
                }
                // Process tag relations
                if (createData.product_tag_ids && createData.product_tag_ids.length > 0) {
                    const tagIds = createData.product_tag_ids.map((tagId) => this.resolveReference(tagId, entityMap));
                    await ProductService_1.default.updateProductTags(productId, tagIds);
                }
                // Create a summary object for the response
                const relationSummary = {
                    product_id: productId,
                    categories_count: createData.product_category_ids?.length || 0,
                    collections_count: createData.product_collection_ids?.length || 0,
                    labels_count: createData.product_label_ids?.length || 0,
                    tags_count: createData.product_tag_ids?.length || 0
                };
                created.push(relationSummary);
                if (ref_key) {
                    entityMap.product_relations.set(ref_key, `product_${productId}_relations`);
                }
            }
            catch (error) {
                response.errors.push(`Product relation creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.product_relations = created;
        }
    }
    async createSlugs(slugs, entityMap, response) {
        const created = [];
        for (const slugData of slugs) {
            try {
                const processedData = this.processEntityData(slugData, entityMap);
                const { ref_key, ...createData } = processedData;
                const slug = await SlugService_1.default.createSlug(createData);
                created.push(slug);
                if (ref_key) {
                    entityMap.slugs.set(ref_key, slug.id);
                }
            }
            catch (error) {
                response.errors.push(`Slug creation failed: ${error.message}`);
            }
        }
        if (created.length > 0) {
            response.created_entities.slugs = created;
        }
    }
}
exports.default = new BulkCreationService();
