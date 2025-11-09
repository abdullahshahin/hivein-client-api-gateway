"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const shortcodeHelper_1 = require("../utils/shortcodeHelper");
const sequelize_1 = require("sequelize");
class PageService {
    /**
     * Convert content to JSON shortcodes for response
     */
    enrichWithContentJson(page) {
        const pageData = page.get({ plain: true });
        const { shortcodes } = shortcodeHelper_1.ShortcodeHelper.safeParseShortcodes(pageData.content || '');
        return {
            ...pageData,
            content_json: shortcodes
        };
    }
    /**
     * Get all pages with optional filtering
     */
    async getAllPages(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const pages = await models_1.Page.findAll({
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
    async getPageById(id) {
        const page = await models_1.Page.findByPk(id, {
            attributes: [
                'id', 'name', 'content', 'user_id', 'image',
                'template', 'description', 'status'
            ]
        });
        if (!page)
            return null;
        return this.enrichWithContentJson(page);
    }
    /**
     * Create a new page
     * Accepts either content or content_json (or both)
     */
    async createPage(data) {
        let content = data.content;
        // If content_json is provided, convert it to shortcode string
        if (data.content_json && Array.isArray(data.content_json)) {
            if (shortcodeHelper_1.ShortcodeHelper.validateShortcodes(data.content_json)) {
                const { content: generatedContent, errors } = shortcodeHelper_1.ShortcodeHelper.safeGenerateShortcodes(data.content_json);
                if (errors.length === 0) {
                    content = generatedContent;
                }
                else {
                    throw new Error(`Invalid shortcode JSON: ${errors.join(', ')}`);
                }
            }
            else {
                throw new Error('Invalid shortcode JSON structure');
            }
        }
        // Create page with potentially updated content
        const createData = { ...data };
        delete createData.content_json; // Remove content_json from creation data
        if (content !== undefined) {
            createData.content = content;
        }
        const page = await models_1.Page.create(createData);
        const result = this.enrichWithContentJson(page);
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing page
     * Accepts either content or content_json (or both)
     */
    async updatePage(id, data) {
        const page = await models_1.Page.findByPk(id);
        if (!page)
            return null;
        let content = data.content;
        // If content_json is provided, convert it to shortcode string
        if (data.content_json && Array.isArray(data.content_json)) {
            if (shortcodeHelper_1.ShortcodeHelper.validateShortcodes(data.content_json)) {
                const { content: generatedContent, errors } = shortcodeHelper_1.ShortcodeHelper.safeGenerateShortcodes(data.content_json);
                if (errors.length === 0) {
                    content = generatedContent;
                }
                else {
                    throw new Error(`Invalid shortcode JSON: ${errors.join(', ')}`);
                }
            }
            else {
                throw new Error('Invalid shortcode JSON structure');
            }
        }
        // Update page with potentially updated content
        const updateData = { ...data };
        delete updateData.content_json; // Remove content_json from update data
        if (content !== undefined) {
            updateData.content = content;
        }
        await page.update(updateData);
        const result = this.enrichWithContentJson(page);
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete a page
     */
    async deletePage(id) {
        const page = await models_1.Page.findByPk(id);
        if (!page)
            return false;
        await page.destroy();
        return true;
    }
    /**
     * Search pages by name, content, or description
     */
    async searchPages(query) {
        const pages = await models_1.Page.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { name: { [sequelize_1.Op.like]: `%${query}%` } },
                    { content: { [sequelize_1.Op.like]: `%${query}%` } },
                    { description: { [sequelize_1.Op.like]: `%${query}%` } }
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
    async searchPagesByShortcode(shortcodeName) {
        const pages = await models_1.Page.findAll({
            where: {
                content: { [sequelize_1.Op.like]: `%[${shortcodeName}%` }
            },
            attributes: [
                'id', 'name', 'content', 'user_id', 'image',
                'template', 'description', 'status'
            ]
        });
        // Filter results to only include pages that actually contain the shortcode
        const filteredPages = pages.filter(page => {
            const { shortcodes } = shortcodeHelper_1.ShortcodeHelper.safeParseShortcodes(page.content || '');
            return shortcodes.some(shortcode => shortcode.name === shortcodeName);
        });
        return filteredPages.map(page => this.enrichWithContentJson(page));
    }
    /**
     * Get all unique shortcode names used across all pages
     */
    async getUsedShortcodes() {
        const pages = await models_1.Page.findAll({
            attributes: ['content'],
            where: {
                content: { [sequelize_1.Op.not]: null }
            }
        });
        const allShortcodes = new Set();
        pages.forEach(page => {
            const { shortcodes } = shortcodeHelper_1.ShortcodeHelper.safeParseShortcodes(page.content || '');
            shortcodes.forEach(shortcode => {
                allShortcodes.add(shortcode.name);
            });
        });
        return Array.from(allShortcodes).sort();
    }
    /**
     * Validate shortcode content for a page
     */
    async validatePageShortcodes(content) {
        const { shortcodes, errors } = shortcodeHelper_1.ShortcodeHelper.safeParseShortcodes(content);
        return {
            isValid: errors.length === 0,
            errors,
            shortcodes
        };
    }
}
exports.default = new PageService();
