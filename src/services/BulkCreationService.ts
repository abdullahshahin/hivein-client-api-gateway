import { sequelize } from '../config/database';

// Import all services
import MenuService from './MenuService';
import MenuNodeService from './MenuNodeService';
import CategoryService from './CategoryService';
import PageService from './PageService';
import SlugService from './SlugService';
import AdService from './AdService';
import AnnouncementService from './AnnouncementService';
import BrandService from './BrandService';
import CurrencyService from './CurrencyService';
import SettingService from './SettingService';
import WidgetService from './WidgetService';
import SimpleSliderService from './SimpleSliderService';
import SimpleSliderItemService from './SimpleSliderItemService';
import FaqCategoryService from './FaqCategoryService';
import FaqService from './FaqService';
import ProductCategoryService from './ProductCategoryService';
import ProductCollectionService from './ProductCollectionService';
import ProductService from './ProductService';
import ProductCrossSaleService from './ProductCrossSaleService';
import ProductLabelService from './ProductLabelService';
import ProductOptionService from './ProductOptionService';
import ProductTagService from './ProductTagService';
import ProductVariationService from './ProductVariationService';
import LanguageService from './LanguageService';
import TagService from './TagService';
import PostService from './PostService';
import TestimonialService from './TestimonialService';
import TeamService from './TeamService';
import UnsplashService from './UnsplashService';

import { CategoryCreationAttributes } from '../models/Category';
import { AdCreationAttributes } from '../models/Ad';
import { AnnouncementCreationAttributes } from '../models/Announcement';
import { BrandCreationAttributes } from '../models/Brand';
import { CurrencyCreationAttributes } from '../models/Currency';
import { FaqCategoryCreationAttributes } from '../models/FaqCategory';
import { FaqCreationAttributes } from '../models/Faq';
import { MenuNodeCreationAttributes } from '../models/MenuNode';
import { MenuCreationAttributes } from '../models/Menu';
import { PageCreationAttributes } from '../models/Page';
import { ProductCategoryCreationAttributes } from '../models/ProductCategory';
import { ProductCollectionCreationAttributes } from '../models/ProductCollection';
import { ProductCrossSaleRelationAttributes } from '../models/ProductCrossSaleRelation';
import { ProductLabelCreationAttributes } from '../models/ProductLabel';
import { ProductOptionCreationAttributes } from '../models/ProductOption';
import { ProductCreationAttributes } from '../models/Product';
import { ProductTagCreationAttributes } from '../models/ProductTag';
import { ProductVariationCreationAttributes } from '../models/ProductVariation';
import { SettingCreationAttributes } from '../models/Setting';
import { SimpleSliderCreationAttributes } from '../models/SimpleSlider';
import { SimpleSliderItemCreationAttributes } from '../models/SimpleSliderItem';
import { SlugCreationAttributes } from '../models/Slug';
import { WidgetCreationAttributes } from '../models/Widget';
import { LanguageCreationAttributes } from '../models/Language';
import { TagCreationAttributes } from '../models/Tag';
import { PostCreationAttributes } from '../models/Post';
import { TestimonialCreationAttributes } from '../models/Testimonial';
import { TeamCreationAttributes } from '../models/Team';

import { UnsplashSearchOptions } from '../types'

import { BulkCreationRequest, BulkCreationResponse } from '../types/index'

// Product Relations interface
interface ProductRelationCreationAttributes {
  ref_key?: string;
  product_id: number | { ref_type: string; ref_key: string };
  product_category_ids?: (number | { ref_type: string; ref_key: string })[];
  product_collection_ids?: (number | { ref_type: string; ref_key: string })[];
  product_label_ids?: (number | { ref_type: string; ref_key: string })[];
  product_tag_ids?: (number | { ref_type: string; ref_key: string })[];
}

interface CreatedEntityMap {
  currencies: Map<string, number>;
  brands: Map<string, number>;
  settings: Map<string, number>;
  faq_categories: Map<string, number>;
  product_categories: Map<string, number>;
  menus: Map<string, number>;
  categories: Map<string, number>;
  pages: Map<string, number>;
  ads: Map<string, string>;
  announcements: Map<string, number>;
  widgets: Map<string, number>;
  simple_sliders: Map<string, number>;
  simple_sliders_by_key: Map<string, string>;
  product_collections: Map<string, number>;
  product_labels: Map<string, number>;
  product_tags: Map<string, number>;
  menu_nodes: Map<string, number>;
  simple_slider_items: Map<string, number>;
  faqs: Map<string, number>;
  products: Map<string, number>;
  product_options: Map<string, number>;
  product_variations: Map<string, number>;
  product_cross_sales: Map<string, number>;
  slugs: Map<string, number>;
  languages: Map<string, number>;
  tags: Map<string, number>;
  posts: Map<string, number>;
  testimonials: Map<string, number>;
  teams: Map<string, number>;
  product_relations: Map<string, string>;
  media_files: Map<string, any>;
}

class BulkCreationService {
  /**
   * Create multiple entities in the correct dependency order
   */
  async createBulk(data: BulkCreationRequest): Promise<BulkCreationResponse> {
    const transaction = await sequelize.transaction();
    
    try {
      const createdEntities: CreatedEntityMap = {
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

      const response: BulkCreationResponse = {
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

    } catch (error: any) {
      await transaction.rollback();
      throw new Error(`Bulk creation failed: ${error.message}`);
    }
  }

  private resolveReference(reference: any, entityMap: CreatedEntityMap): any {
    if (typeof reference === 'object' && reference !== null && reference.ref_type && reference.ref_key) {
      const entityType = reference.ref_type as keyof CreatedEntityMap;
      const entityId = entityMap[entityType]?.get(reference.ref_key);
      
      if (entityId === undefined) {
        throw new Error(`Reference not found: ${reference.ref_type}:${reference.ref_key}`);
      }
      
      return entityId;
    }
    
    return reference;
  }

  private processEntityData(data: any, entityMap: CreatedEntityMap): any {
    // Handle null or undefined
    if (data === null || data === undefined) {
      return data;
    }

    const processed = { ...data };

    if(this.isReferenceObject(processed)) {
      return this.resolveReference(processed, entityMap);
    }  
    // Process regular object - recursively process all properties
    for (const [key, value] of Object.entries(data)) {
      if (value != null && this.isReferenceObject(value)) {
        processed[key] = this.resolveReference(value, entityMap);
      } else if (value != null && !this.isReferenceObject(value) && Array.isArray(value) && value.length > 0) {
        processed[key] = value.map(item => this.processEntityData(item, entityMap));
      } else if(value != null && typeof value === 'object' && !this.isReferenceObject(value) && Object.keys(value as any).length > 0) {
        processed[key] = this.processEntityData(value as any, entityMap);
      } else
        processed[key] = value;
    }
      return processed;
  }

  // Helper method to check if an object is a reference object
  private isReferenceObject(obj: any): boolean {
    return obj && 
           typeof obj === 'object' && 
           'ref_type' in obj && 
           'ref_key' in obj &&
           Object.keys(obj).length === 2; // Ensures it only has these two properties
  }

  // New entity creation methods

  private async createImages(images: Array<UnsplashSearchOptions & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const mediaOptions = {
      shouldAutoSave: true,
      user_id: 1,
      folder_id: 0,
      size: 'regular',
      filename_prefix: "",
      search_context: "initial search"
    }
    const created = [];
    for(const image of images) {
      try {
        const processedData = this.processEntityData(image, entityMap);
        const { ref_key, ...createData } = processedData;
        const result = UnsplashService.searchPhotos(createData, mediaOptions);
        created.push(result);
        if (ref_key) {
          entityMap.media_files.set(ref_key, (await result).mediaStore.saved_files.map(i => i.url)[0]);
        }
      } catch (error: any) {
        response.errors.push(`Media File(s) creation failed: ${error.message}`);
      }
    }
    
  }

  private async createLanguages(languages: Array<LanguageCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const languageData of languages) {
      try {
        const processedData = this.processEntityData(languageData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const language = await LanguageService.createLanguage(createData);
        created.push(language);
        
        if (ref_key) {
          entityMap.languages.set(ref_key, language.lang_id);
        }
      } catch (error: any) {
        response.errors.push(`Language creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.languages = created;
    }
  }

  private async createTags(tags: Array<TagCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const tagData of tags) {
      try {
        const processedData = this.processEntityData(tagData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const tag = await TagService.createTag(createData);
        created.push(tag);
        
        if (ref_key) {
          entityMap.tags.set(ref_key, tag.id);
        }
      } catch (error: any) {
        response.errors.push(`Tag creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.tags = created;
    }
  }

  private async createTestimonials(testimonials: Array<TestimonialCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const testimonialData of testimonials) {
      try {
        const processedData = this.processEntityData(testimonialData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const testimonial = await TestimonialService.createTestimonial(createData);
        created.push(testimonial);
        
        if (ref_key) {
          entityMap.testimonials.set(ref_key, testimonial.id);
        }
      } catch (error: any) {
        response.errors.push(`Testimonial creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.testimonials = created;
    }
  }

  private async createTeams(teams: Array<TeamCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const teamData of teams) {
      try {
        const processedData = this.processEntityData(teamData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const team = await TeamService.createTeamMember(createData);
        created.push(team);
        
        if (ref_key) {
          entityMap.teams.set(ref_key, team.id);
        }
      } catch (error: any) {
        response.errors.push(`Team creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.teams = created;
    }
  }

  private async createPosts(posts: Array<PostCreationAttributes & { ref_key?: string; tag_ids?: number[]; category_ids?: number[] }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const postData of posts) {
      try {
        const processedData = this.processEntityData(postData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        // Handle tag_ids and category_ids arrays with potential references
        if (createData.tag_ids) {
          createData.tag_ids = createData.tag_ids.map((tagId: any) => 
            this.resolveReference(tagId, entityMap)
          );
        }
        
        if (createData.category_ids) {
          createData.category_ids = createData.category_ids.map((categoryId: any) => 
            this.resolveReference(categoryId, entityMap)
          );
        }
        
        const post = await PostService.createPost(createData);
        created.push(post);
        
        if (ref_key) {
          entityMap.posts.set(ref_key, post.id);
        }
      } catch (error: any) {
        response.errors.push(`Post creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.posts = created;
    }
  }

  // Existing entity creation methods (unchanged)

  private async createCurrencies(currencies: Array<CurrencyCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const currencyData of currencies) {
      try {
        const processedData = this.processEntityData(currencyData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const currency = await CurrencyService.createCurrency(createData);
        created.push(currency);
        
        if (ref_key) {
          entityMap.currencies.set(ref_key, currency.id);
        }
      } catch (error: any) {
        response.errors.push(`Currency creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.currencies = created;
    }
  }

  private async createBrands(brands: Array<BrandCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const brandData of brands) {
      try {
        const processedData = this.processEntityData(brandData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const brand = await BrandService.createBrand(createData);
        created.push(brand);
        
        if (ref_key) {
          entityMap.brands.set(ref_key, brand.id);
        }
      } catch (error: any) {
        response.errors.push(`Brand creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.brands = created;
    }
  }

  private async createSettings(settings: Array<SettingCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const settingData of settings) {
      try {
        const processedData = this.processEntityData(settingData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const setting = await SettingService.createSetting(createData);
        created.push(setting);
        
        if (ref_key) {
          entityMap.settings.set(ref_key, setting.id);
        }
      } catch (error: any) {
        response.errors.push(`Setting creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.settings = created;
    }
  }

  private async createFaqCategories(faqCategories: Array<FaqCategoryCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const categoryData of faqCategories) {
      try {
        const processedData = this.processEntityData(categoryData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const category = await FaqCategoryService.createCategory(createData);
        created.push(category);
        
        if (ref_key) {
          entityMap.faq_categories.set(ref_key, category.id);
        }
      } catch (error: any) {
        response.errors.push(`FAQ Category creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.faq_categories = created;
    }
  }

  private async createProductCategories(productCategories: Array<ProductCategoryCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const categoryData of productCategories) {
      try {
        const processedData = this.processEntityData(categoryData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const category = await ProductCategoryService.createCategory(createData);
        created.push(category);
        
        if (ref_key) {
          entityMap.product_categories.set(ref_key, category.id);
        }
      } catch (error: any) {
        response.errors.push(`Product Category creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.product_categories = created;
    }
  }

  private async createMenus(menus: Array<MenuCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const menuData of menus) {
      try {
        const processedData = this.processEntityData(menuData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const menu = await MenuService.createMenu(createData);
        created.push(menu);
        
        if (ref_key) {
          entityMap.menus.set(ref_key, menu.id);
        }
      } catch (error: any) {
        response.errors.push(`Menu creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.menus = created;
    }
  }

  private async createCategories(categories: Array<CategoryCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const categoryData of categories) {
      try {
        const processedData = this.processEntityData(categoryData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const category = await CategoryService.createCategory(createData);
        created.push(category);
        
        if (ref_key) {
          entityMap.categories.set(ref_key, category.id);
        }
      } catch (error: any) {
        response.errors.push(`Category creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.categories = created;
    }
  }

  private async createPages(pages: Array<PageCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const pageData of pages) {
      try {
        const processedData = this.processEntityData(pageData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const page = await PageService.createPage(createData);
        created.push(page);
        
        if (ref_key) {
          entityMap.pages.set(ref_key, page.id);
        }
      } catch (error: any) {
        response.errors.push(`Page creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.pages = created;
    }
  }

  private async createAds(ads: Array<AdCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const adData of ads) {
      try {
        const processedData = this.processEntityData(adData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const ad = await AdService.createAd(createData);
        created.push(ad);
        
        if (ref_key) {
          entityMap.ads.set(ref_key, ad.key);
        }
      } catch (error: any) {
        response.errors.push(`Ad creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.ads = created;
    }
  }

  private async createAnnouncements(announcements: Array<AnnouncementCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const announcementData of announcements) {
      try {
        const processedData = this.processEntityData(announcementData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const announcement = await AnnouncementService.createAnnouncement(createData);
        created.push(announcement);
        
        if (ref_key) {
          entityMap.announcements.set(ref_key, announcement.id);
        }
      } catch (error: any) {
        response.errors.push(`Announcement creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.announcements = created;
    }
  }

  private async createWidgets(widgets: Array<WidgetCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const widgetData of widgets) {
      try {
        const processedData = this.processEntityData(widgetData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const widget = await WidgetService.createWidget(createData);
        created.push(widget);
        
        if (ref_key) {
          entityMap.widgets.set(ref_key, widget.id);
        }
      } catch (error: any) {
        response.errors.push(`Widget creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.widgets = created;
    }
  }

  private async createSimpleSliders(sliders: Array<SimpleSliderCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const sliderData of sliders) {
      try {
        const processedData = this.processEntityData(sliderData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const slider = await SimpleSliderService.createSlider(createData);
        created.push(slider);
        
        if (ref_key) {
          entityMap.simple_sliders_by_key.set(ref_key, slider.key);
          entityMap.simple_sliders.set(ref_key, slider.id);
        }
      } catch (error: any) {
        response.errors.push(`Simple Slider creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.simple_sliders = created;
    }
  }

  private async createProductCollections(collections: Array<ProductCollectionCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const collectionData of collections) {
      try {
        const processedData = this.processEntityData(collectionData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const collection = await ProductCollectionService.createCollection(createData);
        created.push(collection);
        
        if (ref_key) {
          entityMap.product_collections.set(ref_key, collection.id);
        }
      } catch (error: any) {
        response.errors.push(`Product Collection creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.product_collections = created;
    }
  }

  private async createProductLabels(labels: Array<ProductLabelCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const labelData of labels) {
      try {
        const processedData = this.processEntityData(labelData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const label = await ProductLabelService.createLabel(createData);
        created.push(label);
        
        if (ref_key) {
          entityMap.product_labels.set(ref_key, label.id);
        }
      } catch (error: any) {
        response.errors.push(`Product Label creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.product_labels = created;
    }
  }

  private async createProductTags(tags: Array<ProductTagCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const tagData of tags) {
      try {
        const processedData = this.processEntityData(tagData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const tag = await ProductTagService.createTag(createData);
        created.push(tag);
        
        if (ref_key) {
          entityMap.product_tags.set(ref_key, tag.id);
        }
      } catch (error: any) {
        response.errors.push(`Product Tag creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.product_tags = created;
    }
  }

  private async createMenuNodes(menuNodes: Array<MenuNodeCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const nodeData of menuNodes) {
      try {
        const processedData = this.processEntityData(nodeData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const node = await MenuNodeService.createNode(createData);
        created.push(node);
        
        if (ref_key) {
          entityMap.menu_nodes.set(ref_key, node.id);
        }
      } catch (error: any) {
        response.errors.push(`Menu Node creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.menu_nodes = created;
    }
  }

  private async createSimpleSliderItems(items: Array<SimpleSliderItemCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const itemData of items) {
      try {
        const processedData = this.processEntityData(itemData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const item = await SimpleSliderItemService.createItem(createData);
        created.push(item);
        
        if (ref_key) {
          entityMap.simple_slider_items.set(ref_key, item.id);
        }
      } catch (error: any) {
        response.errors.push(`Simple Slider Item creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.simple_slider_items = created;
    }
  }

  private async createFaqs(faqs: Array<FaqCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const faqData of faqs) {
      try {
        const processedData = this.processEntityData(faqData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const faq = await FaqService.createFaq(createData);
        created.push(faq);
        
        if (ref_key) {
          entityMap.faqs.set(ref_key, faq.id);
        }
      } catch (error: any) {
        response.errors.push(`FAQ creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.faqs = created;
    }
  }

  private async createProducts(products: Array<ProductCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const productData of products) {
      try {
        const processedData = this.processEntityData(productData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const product = await ProductService.createProduct(createData);
        created.push(product);
        
        if (ref_key) {
          entityMap.products.set(ref_key, product.id);
        }
      } catch (error: any) {
        response.errors.push(`Product creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.products = created;
    }
  }

  private async createProductOptions(options: Array<ProductOptionCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const optionData of options) {
      try {
        const processedData = this.processEntityData(optionData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const option = await ProductOptionService.createOption(createData);
        created.push(option);
        
        if (ref_key) {
          entityMap.product_options.set(ref_key, option.id);
        }
      } catch (error: any) {
        response.errors.push(`Product Option creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.product_options = created;
    }
  }

  private async createProductVariations(variations: Array<ProductVariationCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const variationData of variations) {
      try {
        const processedData = this.processEntityData(variationData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const variation = await ProductVariationService.createVariation(createData);
        created.push(variation);
        
        if (ref_key) {
          entityMap.product_variations.set(ref_key, variation.id);
        }
      } catch (error: any) {
        response.errors.push(`Product Variation creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.product_variations = created;
    }
  }

  private async createProductCrossSales(crossSales: Array<ProductCrossSaleRelationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const crossSaleData of crossSales) {
      try {
        const processedData = this.processEntityData(crossSaleData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const crossSale = await ProductCrossSaleService.createCrossSale(createData);
        created.push(crossSale);
        
        if (ref_key) {
          entityMap.product_cross_sales.set(ref_key, crossSale.from_product_id);
        }
      } catch (error: any) {
        response.errors.push(`Product Cross Sale creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.product_cross_sales = created;
    }
  }

  private async createProductRelations(
    relations: Array<ProductRelationCreationAttributes>, 
    entityMap: CreatedEntityMap, 
    response: BulkCreationResponse
  ): Promise<void> {
    const created = [];
    
    for (const relationData of relations) {
      try {
        const processedData = this.processEntityData(relationData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        // Resolve product_id reference
        const productId = this.resolveReference(createData.product_id, entityMap);
        
        // Process category relations
        if (createData.product_category_ids && createData.product_category_ids.length > 0) {
          const categoryIds = createData.product_category_ids.map((categoryId: any) => 
            this.resolveReference(categoryId, entityMap)
          );
          await ProductService.updateProductCategories(productId, categoryIds);
        }
        
        // Process collection relations
        if (createData.product_collection_ids && createData.product_collection_ids.length > 0) {
          const collectionIds = createData.product_collection_ids.map((collectionId: any) => 
            this.resolveReference(collectionId, entityMap)
          );
          await ProductService.updateProductCollections(productId, collectionIds);
        }
        
        // Process label relations
        if (createData.product_label_ids && createData.product_label_ids.length > 0) {
          const labelIds = createData.product_label_ids.map((labelId: any) => 
            this.resolveReference(labelId, entityMap)
          );
          await ProductService.updateProductLabels(productId, labelIds);
        }
        
        // Process tag relations
        if (createData.product_tag_ids && createData.product_tag_ids.length > 0) {
          const tagIds = createData.product_tag_ids.map((tagId: any) => 
            this.resolveReference(tagId, entityMap)
          );
          await ProductService.updateProductTags(productId, tagIds);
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
      } catch (error: any) {
        response.errors.push(`Product relation creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.product_relations = created;
    }
  }
  
  private async createSlugs(slugs: Array<SlugCreationAttributes & { ref_key?: string }>, entityMap: CreatedEntityMap, response: BulkCreationResponse): Promise<void> {
    const created = [];
    
    for (const slugData of slugs) {
      try {
        const processedData = this.processEntityData(slugData, entityMap);
        const { ref_key, ...createData } = processedData;
        
        const slug = await SlugService.createSlug(createData);
        created.push(slug);
        
        if (ref_key) {
          entityMap.slugs.set(ref_key, slug.id);
        }
      } catch (error: any) {
        response.errors.push(`Slug creation failed: ${error.message}`);
      }
    }
    
    if (created.length > 0) {
      response.created_entities.slugs = created;
    }
  }
}

export default new BulkCreationService();