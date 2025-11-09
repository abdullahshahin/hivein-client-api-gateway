// Error response structure
export interface ErrorResponse {
  status: string;
  message: string;
  errors?: any;
}

// Success response structure
export interface SuccessResponse {
  status: string;
  data: any;
  message?: string;
}

// Generic response type
export type ApiResponse = ErrorResponse | SuccessResponse;

// QueryOptions for pagination, sorting, etc.
export interface QueryOptions {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'ASC' | 'DESC';
  filter?: Record<string, any>;
}

// Language response structure
export interface LanguageResponse {
  lang_id: number;
  lang_name: string;
  lang_locale: string;
  lang_code: string;
  lang_flag?: string | null;
  lang_is_default: number;
  lang_order: number;
  lang_is_rtl: number;
}

// Tag response structure
export interface TagResponse {
  id: number;
  name: string;
  author_id?: number | null;
  author_type: string;
  description?: string | null;
  status: string;
  posts?: PostResponse[];
}

// Post response structure
export interface PostResponse {
  id: number;
  name: string;
  description?: string | null;
  content?: string | null;
  status: string;
  author_id?: number | null;
  author_type: string;
  is_featured: number;
  image?: string | null;
  views: number;
  format_type?: string | null;
  tags?: TagResponse[];
  categories?: CategoryResponse[];
}

// Testimonial response structure
export interface TestimonialResponse {
  id: number;
  name: string;
  content: string;
  image?: string | null;
  company?: string | null;
  status: string;
}

// Team response structure
export interface TeamResponse {
  id: number;
  name: string;
  photo?: string | null;
  title?: string | null;
  location?: string | null;
  socials?: string | null;
  status: string;
  content?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  website?: string | null;
  description?: string | null;
}

// Menu response structure (without timestamps)
export interface MenuResponse {
  id: number;
  name: string;
  slug: string | null;
  status: string;
  nodes?: MenuNodeResponse[];
}

// MenuNode response structure (without timestamps)
export interface MenuNodeResponse {
  id: number;
  menu_id: number;
  parent_id: number;
  reference_id: number | null;
  reference_type: string | null;
  url: string | null;
  icon_font: string | null;
  position: number;
  title: string | null;
  css_class: string | null;
  target: string;
  has_child: number;
  children?: MenuNodeResponse[];
}

// Category response structure (without timestamps)
export interface CategoryResponse {
  id: number;
  name: string;
  parent_id: number;
  description: string | null;
  status: string;
  author_id: number | null;
  author_type: string;
  icon: string | null;
  order: number;
  is_featured: number;
  is_default: number;
  children?: CategoryResponse[];
}

// Page response structure (without timestamps)
export interface PageResponse {
  id: number;
  name: string;
  content: string | null;
  user_id: number | null;
  image: string | null;
  template: string | null;
  description: string | null;
  status: string;
}

// Slug response structure (without timestamps)
export interface SlugResponse {
  id: number;
  key: string;
  reference_id: number;
  reference_type: string;
  prefix: string;
}

// Ad response structure (without timestamps)
export interface AdResponse {
  id: number;
  name: string;
  expired_at?: Date | null;
  location?: string | null;
  key: string;
  image?: string | null;
  url?: string | null;
  clicked: number;
  order: number;
  status: string;
  open_in_new_tab: boolean;
  tablet_image?: string | null;
  mobile_image?: string | null;
}

// Announcement response structure (without timestamps)
export interface AnnouncementResponse {
  id: number;
  name: string;
  content: string;
  has_action: boolean;
  action_label?: string | null;
  action_url?: string | null;
  action_open_new_tab: boolean;
  dismissible: boolean;
  start_date?: Date | null;
  end_date?: Date | null;
  is_active: boolean;
}

// Brand response structure (without timestamps)
export interface BrandResponse {
  id: number;
  name: string;
  description?: string | null;
  website?: string | null;
  logo?: string | null;
  status: string;
  order: number;
  is_featured: number;
}

// Currency response structure (without timestamps)
export interface CurrencyResponse {
  id: number;
  title: string;
  symbol: string;
  is_prefix_symbol: number;
  decimals?: number;
  order?: number;
  is_default: boolean;
  exchange_rate: number;
}

// Product response structure (without timestamps)
export interface ProductResponse {
  id: number;
  name: string;
  description?: string | null;
  content?: string | null;
  status: string;
  images?: string | null;
  sku?: string | null;
  order: number;
  quantity?: number | null;
  allow_checkout_when_out_of_stock: number;
  with_storehouse_management: number;
  is_featured: number;
  brand_id?: number | null;
  is_variation: number;
  sale_type: number;
  price?: number | null;
  sale_price?: number | null;
  start_date?: Date | null;
  end_date?: Date | null;
  length?: number | null;
  wide?: number | null;
  height?: number | null;
  weight?: number | null;
  tax_id?: number | null;
  views: number;
  stock_status?: string | null;
  created_by_id: number;
  created_by_type: string;
  image?: string | null;
  product_type?: string | null;
  barcode?: string | null;
  cost_per_item?: number | null;
  generate_license_code: number;
  brand?: BrandResponse;
  categories?: ProductCategoryResponse[];
  collections?: ProductCollectionResponse[];
  labels?: ProductLabelResponse[];
  tags?: ProductTagResponse[];
  crossSaleRelations?: ProductCrossSaleRelationResponse[];
  variations?: ProductVariationResponse[];
  options?: ProductOptionResponse[];
}

// ProductCategory response structure (without timestamps)
export interface ProductCategoryResponse {
  id: number;
  name: string;
  parent_id: number;
  description?: string | null;
  status: string;
  order: number;
  image?: string | null;
  is_featured: number;
  icon?: string | null;
  icon_image?: string | null;
  children?: ProductCategoryResponse[];
  products?: ProductResponse[];
}

// ProductCollection response structure (without timestamps)
export interface ProductCollectionResponse {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
  image?: string | null;
  status: string;
  is_featured: number;
  products?: ProductResponse[];
}

// ProductLabel response structure (without timestamps)
export interface ProductLabelResponse {
  id: number;
  name: string;
  color?: string | null;
  status: string;
  products?: ProductResponse[];
}

// ProductAttributeSet response structure (without timestamps)
export interface ProductAttributeSetResponse {
  id: number;
  title: string;
  slug?: string | null;
  display_layout: string;
  is_searchable: number;
  is_comparable: number;
  is_use_in_product_listing: number;
  status: string;
  order: number;
  use_image_from_product_variation: number;
  attributes?: ProductAttributeResponse[];
}

// ProductAttribute response structure (without timestamps)
export interface ProductAttributeResponse {
  id: number;
  attribute_set_id: number;
  title: string;
  slug?: string | null;
  color?: string | null;
  image?: string | null;
  is_default: number;
  order: number;
  attributeSet?: ProductAttributeSetResponse;
}

// ProductTag response structure (without timestamps)
export interface ProductTagResponse {
  id: number;
  name: string;
  description?: string | null;
  status: string;
  products?: ProductResponse[];
}

// ProductCrossSaleRelation response structure
export interface ProductCrossSaleRelationResponse {
  from_product_id: number;
  to_product_id: number;
  is_variant: number;
  price?: number | null;
  price_type: string;
  apply_to_all_variations: number;
  fromProduct?: ProductResponse;
  toProduct?: ProductResponse;
}

// ProductVariation response structure
export interface ProductVariationResponse {
  id: number;
  product_id?: number | null;
  configurable_product_id: number;
  is_default: number;
  product?: ProductResponse;
  configurableProduct?: ProductResponse;
  variationItems?: ProductVariationItemResponse[];
}

// ProductVariationItem response structure
export interface ProductVariationItemResponse {
  id: number;
  attribute_id: number;
  variation_id: number;
  attribute?: ProductAttributeResponse;
  variation?: ProductVariationResponse;
}

// ProductOption response structure (without timestamps)
export interface ProductOptionResponse {
  id: number;
  name: string;
  option_type?: string | null;
  product_id: number;
  order: number;
  required: number;
  product?: ProductResponse;
  optionValues?: ProductOptionValueResponse[];
}

// ProductOptionValue response structure (without timestamps)
export interface ProductOptionValueResponse {
  id: number;
  option_id: number;
  option_value?: string | null;
  affect_price?: number | null;
  order: number;
  affect_type: number;
  option?: ProductOptionResponse;
}

// Setting response structure (without timestamps)
export interface SettingResponse {
  id: number;
  key: string;
  value: string | null;
}

// Widget response structure (without timestamps)
export interface WidgetResponse {
  id: number;
  widget_id: string;
  sidebar_id: string;
  theme: string;
  position: number;
  data: string | null;
}

// SimpleSlider response structure (without timestamps)
export interface SimpleSliderResponse {
  id: number;
  name: string;
  key: string;
  description: string | null;
  status: string;
  items?: SimpleSliderItemResponse[];
}

// SimpleSliderItem response structure (without timestamps)
export interface SimpleSliderItemResponse {
  id: number;
  simple_slider_id: number;
  title: string | null;
  image: string;
  link: string | null;
  description: string | null;
  order: number;
  slider?: SimpleSliderResponse;
}

// FaqCategory response structure (without timestamps)
export interface FaqCategoryResponse {
  id: number;
  name: string;
  order: number;
  status: string;
  description: string | null;
  faqs?: FaqResponse[];
}

// Faq response structure (without timestamps)
export interface FaqResponse {
  id: number;
  question: string;
  answer: string;
  category_id: number;
  status: string;
  category?: FaqCategoryResponse;
}


// Media File Types
export interface MediaFileResponse {
  id: number;
  user_id: number;
  name: string;
  alt: string | null;
  folder_id: number;
  mime_type: string;
  size: number;
  url: string;
  options: string | null;
  folder?: {
    id: number;
    name: string | null;
    slug: string | null;
  };
  settings?: MediaSettingResponse[];
}

export interface CreateMediaFileRequest {
  user_id: number;
  name: string;
  alt?: string | null;
  folder_id?: number;
  mime_type: string;
  size: number;
  url: string;
  options?: string | null;
}

export interface UpdateMediaFileRequest {
  user_id?: number;
  name?: string;
  alt?: string | null;
  folder_id?: number;
  mime_type?: string;
  size?: number;
  url?: string;
  options?: string | null;
}

// Media Folder Types
export interface MediaFolderResponse {
  id: number;
  user_id: number;
  name: string | null;
  fullPath?: string | null;
  color: string | null;
  slug: string | null;
  parent_id: number;
  children?: MediaFolderResponse[];
  files?: MediaFileResponse[];
  parent?: MediaFolderResponse | null;
}

export interface CreateMediaFolderRequest {
  user_id: number;
  name?: string | null;
  color?: string | null;
  slug?: string | null;
  parent_id?: number;
}

export interface UpdateMediaFolderRequest {
  user_id?: number;
  name?: string | null;
  color?: string | null;
  slug?: string | null;
  parent_id?: number;
}

// Media Setting Types
export interface MediaSettingResponse {
  id: number;
  key: string;
  value: string | null;
  media_id: number | null;
  user_id: number | null;
  media?: {
    id: number;
    name: string;
    url: string;
  };
}

export interface CreateMediaSettingRequest {
  key: string;
  value?: string | null;
  media_id?: number | null;
  user_id?: number | null;
}

export interface UpdateMediaSettingRequest {
  key?: string;
  value?: string | null;
  media_id?: number | null;
  user_id?: number | null;
}

export interface BulkUpdateMediaSettingRequest {
  key: string;
  value: string;
  media_id?: number | null;
  user_id?: number | null;
}

// Filter Types
export interface MediaFileFilter {
  user_id?: number;
  folder_id?: number;
  mime_type?: string;
}

export interface MediaFolderFilter {
  user_id?: number;
  parent_id?: number;
}

export interface MediaSettingFilter {
  media_id?: number;
  user_id?: number;
  key?: string;
}

// Search Types
export interface SearchQuery {
  q: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

// Common MIME Types
export enum MediaMimeType {
  // Images
  JPEG = 'image/jpeg',
  PNG = 'image/png',
  GIF = 'image/gif',
  WEBP = 'image/webp',
  SVG = 'image/svg+xml',
  
  // Documents
  PDF = 'application/pdf',
  DOC = 'application/msword',
  DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  XLS = 'application/vnd.ms-excel',
  XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  PPT = 'application/vnd.ms-powerpoint',
  PPTX = 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  
  // Text
  TXT = 'text/plain',
  CSV = 'text/csv',
  HTML = 'text/html',
  XML = 'text/xml',
  JSON = 'application/json',
  
  // Audio
  MP3 = 'audio/mpeg',
  WAV = 'audio/wav',
  OGG = 'audio/ogg',
  
  // Video
  MP4 = 'video/mp4',
  AVI = 'video/x-msvideo',
  MOV = 'video/quicktime',
  WMV = 'video/x-ms-wmv',
  
  // Archives
  ZIP = 'application/zip',
  RAR = 'application/x-rar-compressed',
  TAR = 'application/x-tar',
  SEVEN_ZIP = 'application/x-7z-compressed'
}

// File size utilities
export const FILE_SIZE = {
  KB: 1024,
  MB: 1024 * 1024,
  GB: 1024 * 1024 * 1024,
  TB: 1024 * 1024 * 1024 * 1024
} as const;

// Utility functions for type checking
export const isImage = (mimeType: string): boolean => {
  return mimeType.startsWith('image/');
};

export const isVideo = (mimeType: string): boolean => {
  return mimeType.startsWith('video/');
};

export const isAudio = (mimeType: string): boolean => {
  return mimeType.startsWith('audio/');
};

export const isDocument = (mimeType: string): boolean => {
  const documentTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument',
    'text/'
  ];
  return documentTypes.some(type => mimeType.includes(type));
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Media folder colors
export const FOLDER_COLORS = [
  '#FF6B6B', // Red
  '#4ECDC4', // Teal
  '#45B7D1', // Blue
  '#96CEB4', // Green
  '#FECA57', // Yellow
  '#FF9FF3', // Pink
  '#54A0FF', // Light Blue
  '#5F27CD', // Purple
  '#00D2D3', // Cyan
  '#FF9F43', // Orange
  '#10AC84', // Emerald
  '#3742FA'  // Indigo
] as const;

export type FolderColor = typeof FOLDER_COLORS[number];

export interface UnsplashPhoto {
  id: string;
  created_at: string;
  updated_at: string;
  width: number;
  height: number;
  color: string;
  blur_hash: string;
  downloads: number;
  likes: number;
  description: string | null;
  alt_description: string | null;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
    thumb: string;
  };
  links: {
    self: string;
    html: string;
    download: string;
    download_location: string;
  };
  user: {
    id: string;
    username: string;
    name: string;
    first_name: string;
    last_name: string;
    instagram_username: string | null;
    twitter_username: string | null;
    portfolio_url: string | null;
    profile_image: {
      small: string;
      medium: string;
      large: string;
    };
  };
  tags?: Array<{
    title: string;
  }>;
}

export interface UnsplashSearchResult {
  total: number;
  total_pages: number;
  results: UnsplashPhoto[];
}

export interface UnsplashSearchOptions {
  query: string;
  page?: number;
  per_page?: number;
  order_by?: 'latest' | 'oldest' | 'popular';
  collections?: string;
  content_filter?: 'low' | 'high';
  color?: 'black_and_white' | 'black' | 'white' | 'yellow' | 'orange' | 'red' | 'purple' | 'magenta' | 'green' | 'teal' | 'blue';
  orientation?: 'landscape' | 'portrait' | 'squarish';
}

export interface UnsplashCollectionOptions {
  page?: number;
  per_page?: number;
}

export interface ProcessedUnsplashPhoto {
  id: string;
  description: string;
  alt_description: string | null;
  width: number;
  height: number;
  color: string;
  downloads: number;
  likes: number;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
    thumb: string;
  };
  download_url: string;
  tags: string[];
  created_at: string;
}
// Add these types to your existing types/index.ts file
// /////////////////////////////////////                              // /////////////////////////////////////
// /////////////////////////////////////                              // /////////////////////////////////////
// /////////////////////////////////////  APP CREATION TYPES BELOW    // /////////////////////////////////////
// /////////////////////////////////////                              // /////////////////////////////////////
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

export interface EntityReference {
  ref_type: string;
  ref_key: string;
}

export interface ProductRelationCreationAttributes {
  ref_key?: string;
  product_id: number | EntityReference;
  product_category_ids?: (number | EntityReference)[];
  product_collection_ids?: (number | EntityReference)[];
  product_label_ids?: (number | EntityReference)[];
  product_tag_ids?: (number | EntityReference)[];
}

export interface BulkCreationRequest {
  languages?: Array<LanguageCreationAttributes & { ref_key?: string }>;
  tags?: Array<TagCreationAttributes & { ref_key?: string }>;
  posts?: Array<PostCreationAttributes & { ref_key?: string }>;
  testimonials?: Array<TestimonialCreationAttributes & { ref_key?: string }>;
  teams?: Array<TeamCreationAttributes & { ref_key?: string }>;
  currencies?: Array<CurrencyCreationAttributes & { ref_key?: string }>;
  brands?: Array<BrandCreationAttributes & { ref_key?: string }>;
  settings?: Array<SettingCreationAttributes & { ref_key?: string }>;
  faq_categories?: Array<FaqCategoryCreationAttributes & { ref_key?: string }>;
  product_categories?: Array<ProductCategoryCreationAttributes & { ref_key?: string }>;
  menus?: Array<MenuCreationAttributes & { ref_key?: string }>;
  categories?: Array<CategoryCreationAttributes & { ref_key?: string }>;
  pages?: Array<PageCreationAttributes & { ref_key?: string }>;
  ads?: Array<AdCreationAttributes & { ref_key?: string }>;
  announcements?: Array<AnnouncementCreationAttributes & { ref_key?: string }>;
  widgets?: Array<WidgetCreationAttributes & { ref_key?: string }>;
  simple_sliders?: Array<SimpleSliderCreationAttributes & { ref_key?: string }>;
  product_collections?: Array<ProductCollectionCreationAttributes & { ref_key?: string }>;
  product_labels?: Array<ProductLabelCreationAttributes & { ref_key?: string }>;
  product_tags?: Array<ProductTagCreationAttributes & { ref_key?: string }>;
  menu_nodes?: Array<MenuNodeCreationAttributes & { ref_key?: string }>;
  simple_slider_items?: Array<SimpleSliderItemCreationAttributes & { ref_key?: string }>;
  faqs?: Array<FaqCreationAttributes & { ref_key?: string }>;
  products?: Array<ProductCreationAttributes & { ref_key?: string }>;
  product_relations?: ProductRelationCreationAttributes[];
  product_options?: Array<ProductOptionCreationAttributes & { ref_key?: string }>;
  product_variations?: Array<ProductVariationCreationAttributes & { ref_key?: string }>;
  product_cross_sales?: Array<ProductCrossSaleRelationAttributes & { ref_key?: string }>;
  slugs?: Array<SlugCreationAttributes & { ref_key?: string }>;
  media_files: Array<UnsplashSearchOptions & { ref_key?: string }>;
}

export interface ProductRelationResponse {
  product_id: number;
  categories_count: number;
  collections_count: number;
  labels_count: number;
  tags_count: number;
}

export interface BulkCreationResponse {
  success: boolean;
  created_entities: {
    languages?: LanguageResponse[];
    tags?: TagResponse[];
    posts?: PostResponse[];
    testimonials?: TestimonialResponse[];
    teams?: TeamResponse[];
    currencies?: CurrencyResponse[];
    brands?: BrandResponse[];
    settings?: SettingResponse[];
    faq_categories?: FaqCategoryResponse[];
    product_categories?: ProductCategoryResponse[];
    menus?: MenuResponse[];
    categories?: CategoryResponse[];
    pages?: PageResponse[];
    ads?: AdResponse[];
    announcements?: AnnouncementResponse[];
    widgets?: WidgetResponse[];
    simple_sliders?: SimpleSliderResponse[];
    product_collections?: ProductCollectionResponse[];
    product_labels?: ProductLabelResponse[];
    product_tags?: ProductTagResponse[];
    menu_nodes?: MenuNodeResponse[];
    simple_slider_items?: SimpleSliderItemResponse[];
    faqs?: FaqResponse[];
    products?: ProductResponse[];
    product_relations?: ProductRelationResponse[];
    product_options?: ProductOptionResponse[];
    product_variations?: ProductVariationResponse[];
    product_cross_sales?: ProductCrossSaleRelationResponse[];
    slugs?: SlugResponse[];
  };
  errors: string[];
}