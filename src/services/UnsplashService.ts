import axios from 'axios';
import MediaFileService from '../services/MediaFileService';
import FileDownloadService from '../services/FileDownloadService';
import { UnsplashSearchOptions, ProcessedUnsplashPhoto, UnsplashSearchResult, UnsplashPhoto, UnsplashCollectionOptions} from '../types';

class UnsplashService {
  private readonly baseUrl = 'https://api.unsplash.com';
  private readonly accessKey: string;
  private readonly defaultPerPage = 20;
  private readonly maxPerPage = 30;

  constructor() {
    this.accessKey = process.env.UNSPLASH_ACCESS_KEY || '';
    
    if (!this.accessKey) {
      throw new Error('UNSPLASH_ACCESS_KEY environment variable is required');
    }
  }

  /**
   * Search for photos by query
   */
  async searchPhotos(options: UnsplashSearchOptions, mediaOptions: {shouldAutoSave: boolean,
    user_id: number,
    folder_id: number,
    size: string,
    filename_prefix: string,
    search_context: string}): Promise<{
        search:{
            total: number;
            total_pages: number;
            photos: ProcessedUnsplashPhoto[]
        },
        mediaStore: {
            saved_files: any[];
            save_errors: any[];
            auto_save_summary: any;
        }
  }> {
    try {
      const params = {
        query: options.query,
        page: options.page || 1,
        per_page: Math.min(options.per_page || this.defaultPerPage, this.maxPerPage),
        order_by: options.order_by || 'relevant',
        content_filter: options.content_filter || 'low',
        ...(options.collections && { collections: options.collections }),
        ...(options.color && { color: options.color }),
        ...(options.orientation && { orientation: options.orientation })
      };

      const response = await axios.get<UnsplashSearchResult>(`${this.baseUrl}/search/photos`, {
        params,
        headers: {
          'Authorization': `Client-ID ${this.accessKey}`,
          'Accept-Version': 'v1'
        },
        timeout: 15000
      });
      let searchPhotosResponse: any = {
            search: {
                total: response.data.total,
                total_pages: response.data.total_pages,
                photos: response.data.results.map(photo => this.processPhoto(photo))
            }
        };
      if(!mediaOptions.shouldAutoSave) {
            return searchPhotosResponse;
      }
      searchPhotosResponse.mediaStore = await this.autoSavePhotos(searchPhotosResponse.search.photos, mediaOptions);
      return searchPhotosResponse;
    } catch (error: any) {
      if (error.response?.status === 401) {
        throw new Error('Invalid Unsplash API key');
      } else if (error.response?.status === 403) {
        throw new Error('Unsplash API rate limit exceeded');
      }
      throw new Error(`Unsplash search failed: ${error.message}`);
    }
  }

  /**
   * Get photos from a specific collection
   */
  async getCollectionPhotos(collectionId: string, options: UnsplashCollectionOptions = {}): Promise<ProcessedUnsplashPhoto[]> {
    try {
      const params = {
        page: options.page || 1,
        per_page: Math.min(options.per_page || this.defaultPerPage, this.maxPerPage)
      };

      const response = await axios.get<UnsplashPhoto[]>(`${this.baseUrl}/collections/${collectionId}/photos`, {
        params,
        headers: {
          'Authorization': `Client-ID ${this.accessKey}`,
          'Accept-Version': 'v1'
        },
        timeout: 15000
      });

      return response.data.map(photo => this.processPhoto(photo));
    } catch (error: any) {
      throw new Error(`Failed to get collection photos: ${error.message}`);
    }
  }

  /**
   * Get a specific photo by ID
   */
  async getPhotoById(photoId: string): Promise<ProcessedUnsplashPhoto> {
    try {
      const response = await axios.get<UnsplashPhoto>(`${this.baseUrl}/photos/${photoId}`, {
        headers: {
          'Authorization': `Client-ID ${this.accessKey}`,
          'Accept-Version': 'v1'
        },
        timeout: 10000
      });

      return this.processPhoto(response.data);
    } catch (error: any) {
      if (error.response?.status === 404) {
        throw new Error('Photo not found');
      }
      throw new Error(`Failed to get photo: ${error.message}`);
    }
  }

  /**
   * Track download for Unsplash API compliance
   */
  async trackDownload(downloadUrl: string): Promise<void> {
    try {
      await axios.get(downloadUrl, {
        headers: {
          'Authorization': `Client-ID ${this.accessKey}`
        },
        timeout: 5000
      });
    } catch (error) {
      // Don't throw error for tracking failures
      console.warn('Failed to track Unsplash download:', error);
    }
  }

  /**
   * Get industry-specific photos
   */
  async getIndustryPhotos(industry: string, options: Partial<UnsplashSearchOptions> = {}, mediaOptions: {shouldAutoSave: boolean,
    user_id: number,
    folder_id: number,
    size: string,
    filename_prefix: string,
    search_context: string}): Promise<{
        search:{
            total: number;
            total_pages: number;
            photos: ProcessedUnsplashPhoto[]
        },
        mediaStore: {
            saved_files: any[];
            save_errors: any[];
            auto_save_summary: any;
        }
  }> {
    const industryQueries = this.getIndustrySearchTerms(industry);
    const query = industryQueries.join(' OR ');
    
    return this.searchPhotos({
      ...options,
      query,
      content_filter: 'high'
    }, mediaOptions);
  }

  /**
   * Get product-specific photos
   */
  async getProductPhotos(productType: string, options: Partial<UnsplashSearchOptions> = {}, mediaOptions: {shouldAutoSave: boolean,
    user_id: number,
    folder_id: number,
    size: string,
    filename_prefix: string,
    search_context: string}): Promise<{
        search:{
            total: number;
            total_pages: number;
            photos: ProcessedUnsplashPhoto[]
        },
        mediaStore: {
            saved_files: any[];
            save_errors: any[];
            auto_save_summary: any;
        }
  }> {
    const enhancedQuery = `${productType} product photography commercial`;
    
    return this.searchPhotos({
      ...options,
      query: enhancedQuery,
      orientation: 'landscape',
      content_filter: 'high'
    }, mediaOptions);
  }

  /**
   * Get photos by mood/style
   */
  async getMoodPhotos(mood: string, options: Partial<UnsplashSearchOptions> = {}, mediaOptions: {shouldAutoSave: boolean,
    user_id: number,
    folder_id: number,
    size: string,
    filename_prefix: string,
    search_context: string}): Promise<{
        search:{
            total: number;
            total_pages: number;
            photos: ProcessedUnsplashPhoto[]
        },
        mediaStore: {
            saved_files: any[];
            save_errors: any[];
            auto_save_summary: any;
        }
  }> {
    const moodQueries = this.getMoodSearchTerms(mood);
    const query = moodQueries.join(' ');
    
    return this.searchPhotos({
      ...options,
      query,
      order_by: 'popular'
    }, mediaOptions);
  }

  /**
   * Process raw Unsplash photo data
   */
  private processPhoto(photo: UnsplashPhoto): ProcessedUnsplashPhoto {
    return {
      id: photo.id,
      description: photo.description || photo.alt_description || 'Untitled',
      alt_description: photo.alt_description,
      width: photo.width,
      height: photo.height,
      color: photo.color,
      downloads: photo.downloads,
      likes: photo.likes,
      urls: photo.urls,
      download_url: photo.links.download_location,
      tags: photo.tags?.map(tag => tag.title) || [],
      created_at: photo.created_at
    };
  }

  /**
   * Get industry-specific search terms
   */
  private getIndustrySearchTerms(industry: string): string[] {
    const industryTerms: Record<string, string[]> = {
      'technology': ['technology', 'software', 'coding', 'computer', 'digital', 'innovation'],
      'healthcare': ['healthcare', 'medical', 'hospital', 'doctor', 'medicine', 'health'],
      'finance': ['finance', 'banking', 'money', 'investment', 'business', 'financial'],
      'education': ['education', 'learning', 'school', 'university', 'teaching', 'study'],
      'retail': ['retail', 'shopping', 'store', 'customer', 'commerce', 'sales'],
      'manufacturing': ['manufacturing', 'factory', 'industrial', 'production', 'machinery'],
      'construction': ['construction', 'building', 'architecture', 'engineering', 'infrastructure'],
      'food': ['food', 'restaurant', 'culinary', 'chef', 'cooking', 'dining'],
      'travel': ['travel', 'tourism', 'vacation', 'destination', 'adventure', 'journey'],
      'real-estate': ['real estate', 'property', 'house', 'home', 'building', 'residential'],
      'automotive': ['automotive', 'car', 'vehicle', 'transportation', 'driving'],
      'fashion': ['fashion', 'clothing', 'style', 'apparel', 'design', 'trends'],
      'fitness': ['fitness', 'gym', 'exercise', 'workout', 'health', 'sport'],
      'agriculture': ['agriculture', 'farming', 'rural', 'crops', 'organic', 'sustainable']
    };

    return industryTerms[industry.toLowerCase()] || [industry];
  }

  /**
   * Get mood-specific search terms
   */
  private getMoodSearchTerms(mood: string): string[] {
    const moodTerms: Record<string, string[]> = {
      'professional': ['professional', 'business', 'corporate', 'office', 'formal'],
      'casual': ['casual', 'relaxed', 'informal', 'everyday', 'comfortable'],
      'modern': ['modern', 'contemporary', 'sleek', 'minimalist', 'clean'],
      'vintage': ['vintage', 'retro', 'classic', 'nostalgic', 'old-fashioned'],
      'creative': ['creative', 'artistic', 'innovative', 'unique', 'imaginative'],
      'luxury': ['luxury', 'premium', 'elegant', 'sophisticated', 'high-end'],
      'natural': ['natural', 'organic', 'eco-friendly', 'sustainable', 'green'],
      'energetic': ['energetic', 'dynamic', 'vibrant', 'active', 'lively'],
      'calm': ['calm', 'peaceful', 'serene', 'tranquil', 'relaxing'],
      'bright': ['bright', 'colorful', 'vibrant', 'cheerful', 'positive'],
      'dark': ['dark', 'moody', 'dramatic', 'mysterious', 'atmospheric']
    };

    return moodTerms[mood.toLowerCase()] || [mood];
  }

  /**
   * Generate filename for Unsplash photo
   */
  generateFilename(photo: ProcessedUnsplashPhoto, prefix?: string): string {
    const cleanDescription = photo.description
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .substring(0, 50);
    
    const timestamp = Date.now();
    const photoId = photo.id.substring(0, 8);
    
    return `${prefix ? prefix + '-' : ''}${cleanDescription}-${photoId}-${timestamp}.jpg`;
  }

  private async autoSavePhotos(photos: any[], options: {
    user_id: number;
    folder_id: number;
    size: string;
    filename_prefix?: string;
    search_context?: string;
  }): Promise<{
    saved_files: any[];
    save_errors: any[];
    auto_save_summary: any;
  }> {
    const savedFiles = [];
    const saveErrors = [];
  
    for (const photo of photos) {
      try {
        // Determine which size URL to use
        const sizeMap = {
          raw: photo.urls.raw,
          full: photo.urls.full,
          regular: photo.urls.regular,
          small: photo.urls.small,
          thumb: photo.urls.thumb
        };
        const imageUrl = sizeMap[options.size as keyof typeof sizeMap] || photo.urls.regular;
  
        // Generate filename
        const filename = this.generateFilename(photo, options.filename_prefix);
  
        // Download the image
        const downloadResult = await FileDownloadService.downloadFromUrl(imageUrl, {
          user_id: options.user_id,
          folder_id: options.folder_id,
          customFilename: filename
        });
  
        // Track download for Unsplash API compliance
        // await UnsplashService.trackDownload(photo.download_url);
  
        // Create media file record
        const mediaFile = await MediaFileService.createFile({
          user_id: options.user_id,
          name: downloadResult.originalName,
          alt: photo.description || photo.alt_description,
          folder_id: options.folder_id,
          mime_type: downloadResult.mimeType,
          size: downloadResult.size,
          url: downloadResult.url,
          options: JSON.stringify({
            source: 'unsplash',
            unsplash_id: photo.id,
            photographer: photo.photographer,
            unsplash_url: `https://unsplash.com/photos/${photo.id}`,
            download_date: new Date().toISOString(),
            original_size: options.size,
            likes: photo.likes,
            downloads: photo.downloads,
            tags: photo.tags,
            search_context: options.search_context
          })
        });
  
        savedFiles.push({
          ...mediaFile,
          unsplash_info: {
            photo_id: photo.id,
            photographer: photo.photographer
          }
        });
  
        // Add small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 200));
  
      } catch (error: any) {
        saveErrors.push({
          photo_id: photo.id,
          error: error.message
        });
      }
    }
  
    return {
      saved_files: savedFiles,
      save_errors: saveErrors,
      auto_save_summary: {
        total_photos: photos.length,
        saved_successfully: savedFiles.length,
        failed_saves: saveErrors.length
      }
    };
  }
}

export default new UnsplashService();