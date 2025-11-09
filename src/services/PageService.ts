import { Page } from '../models';
import { PageAttributes, PageCreationAttributes } from '../models/Page';
import { PageResponse, QueryOptions } from '../types';
import { ShortcodeHelper, Shortcode } from '../utils/shortcodeHelper';
import { Op } from 'sequelize';

// Extended interface for PageResponse with content_json
export interface PageResponseWithJson extends Omit<PageResponse, 'content'> {
  content: string | null;
  content_json: Shortcode[];
}

class PageService {
  /**
   * Convert content to JSON shortcodes for response
   */
  private enrichWithContentJson(page: any): PageResponseWithJson {
    const pageData = page.get({ plain: true });
    const { shortcodes } = ShortcodeHelper.safeParseShortcodes(pageData.content || '');
    
    return {
      ...pageData,
      content_json: shortcodes
    };
  }

  /**
   * Get all pages with optional filtering
   */
  async getAllPages(options?: QueryOptions): Promise<PageResponseWithJson[]> {
    const { page = 1, limit = 10, filter = {} } = options || {};
    
    const pages = await Page.findAll({
      where: filter,
      offset: (page - 1) * limit,
      limit,
      attributes: [
        'id', 'name', 'content', 'user_id', 'image',
        'template', 'description', 'status'
      ],
      order: [['id', 'ASC']]
    });

    return pages.map(page => this.enrichWithContentJson(page));
  }

  /**
   * Get page by ID
   */
  async getPageById(id: number): Promise<PageResponseWithJson | null> {
    const page = await Page.findByPk(id, {
      attributes: [
        'id', 'name', 'content', 'user_id', 'image',
        'template', 'description', 'status'
      ]
    });

    if (!page) return null;
    
    return this.enrichWithContentJson(page);
  }

  /**
   * Create a new page
   * Accepts either content or content_json (or both)
   */
  async createPage(data: PageCreationAttributes & { content_json?: Shortcode[] }): Promise<PageResponseWithJson> {
    let content = data.content;
    // If content_json is provided, convert it to shortcode string
    if (data.content_json && Array.isArray(data.content_json)) {
      if (ShortcodeHelper.validateShortcodes(data.content_json)) {
        const { content: generatedContent, errors } = ShortcodeHelper.safeGenerateShortcodes(data.content_json);
        
        if (errors.length === 0) {
          content = generatedContent;
        } else {
          throw new Error(`Invalid shortcode JSON: ${errors.join(', ')}`);
        }
      } else {
        throw new Error('Invalid shortcode JSON structure');
      }
    }

    // Create page with potentially updated content
    const createData = { ...data };
    delete (createData as any).content_json; // Remove content_json from creation data
    if (content !== undefined) {
      createData.content = content;
    }

    const page = await Page.create(createData);
    
    const result = this.enrichWithContentJson(page);
    
    // Remove timestamps from response
    delete (result as any).created_at;
    delete (result as any).updated_at;
    
    return result;
  }

  /**
   * Update an existing page
   * Accepts either content or content_json (or both)
   */
  async updatePage(id: number, data: Partial<PageAttributes> & { content_json?: Shortcode[] }): Promise<PageResponseWithJson | null> {
    const page = await Page.findByPk(id);
    
    if (!page) return null;
    
    let content = data.content;
    
    // If content_json is provided, convert it to shortcode string
    if (data.content_json && Array.isArray(data.content_json)) {
      if (ShortcodeHelper.validateShortcodes(data.content_json)) {
        const { content: generatedContent, errors } = ShortcodeHelper.safeGenerateShortcodes(data.content_json);
        
        if (errors.length === 0) {
          content = generatedContent;
        } else {
          throw new Error(`Invalid shortcode JSON: ${errors.join(', ')}`);
        }
      } else {
        throw new Error('Invalid shortcode JSON structure');
      }
    }

    // Update page with potentially updated content
    const updateData = { ...data };
    delete (updateData as any).content_json; // Remove content_json from update data
    if (content !== undefined) {
      updateData.content = content;
    }
    
    await page.update(updateData);
    
    const result = this.enrichWithContentJson(page);
    
    // Remove timestamps from response
    delete (result as any).created_at;
    delete (result as any).updated_at;
    
    return result;
  }

  /**
   * Delete a page
   */
  async deletePage(id: number): Promise<boolean> {
    const page = await Page.findByPk(id);
    
    if (!page) return false;
    
    await page.destroy();
    
    return true;
  }

  /**
   * Search pages by name, content, or description
   */
  async searchPages(query: string): Promise<PageResponseWithJson[]> {
    const pages = await Page.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${query}%` } },
          { content: { [Op.like]: `%${query}%` } },
          { description: { [Op.like]: `%${query}%` } }
        ]
      },
      attributes: [
        'id', 'name', 'content', 'user_id', 'image',
        'template', 'description', 'status'
      ]
    });

    return pages.map(page => this.enrichWithContentJson(page));
  }

  /**
   * Search pages by shortcode name
   */
  async searchPagesByShortcode(shortcodeName: string): Promise<PageResponseWithJson[]> {
    const pages = await Page.findAll({
      where: {
        content: { [Op.like]: `%[${shortcodeName}%` }
      },
      attributes: [
        'id', 'name', 'content', 'user_id', 'image',
        'template', 'description', 'status'
      ]
    });

    // Filter results to only include pages that actually contain the shortcode
    const filteredPages = pages.filter(page => {
      const { shortcodes } = ShortcodeHelper.safeParseShortcodes(page.content || '');
      return shortcodes.some(shortcode => shortcode.name === shortcodeName);
    });

    return filteredPages.map(page => this.enrichWithContentJson(page));
  }

  /**
   * Get all unique shortcode names used across all pages
   */
  async getUsedShortcodes(): Promise<string[]> {
    const pages = await Page.findAll({
      attributes: ['content'],
      where: {
        content: { [Op.not]: null }
      }
    });

    const allShortcodes = new Set<string>();
    
    pages.forEach(page => {
      const { shortcodes } = ShortcodeHelper.safeParseShortcodes(page.content || '');
      shortcodes.forEach(shortcode => {
        allShortcodes.add(shortcode.name);
      });
    });

    return Array.from(allShortcodes).sort();
  }

  /**
   * Validate shortcode content for a page
   */
  async validatePageShortcodes(content: string): Promise<{ isValid: boolean; errors: string[]; shortcodes: Shortcode[] }> {
    const { shortcodes, errors } = ShortcodeHelper.safeParseShortcodes(content);
    
    return {
      isValid: errors.length === 0,
      errors,
      shortcodes
    };
  }
}

export default new PageService();