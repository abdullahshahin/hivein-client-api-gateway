"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
class LanguageService {
    /**
     * Get all languages with optional pagination
     */
    async getAllLanguages(options) {
        const { page = 1, limit = 10 } = options || {};
        const languages = await models_1.Language.findAll({
            offset: (page - 1) * limit,
            limit,
            order: [['lang_order', 'ASC'], ['lang_id', 'ASC']]
        });
        return languages.map(language => language.get({ plain: true }));
    }
    /**
     * Get language by ID
     */
    async getLanguageById(id) {
        const language = await models_1.Language.findByPk(id);
        if (!language)
            return null;
        return language.get({ plain: true });
    }
    /**
     * Get language by locale
     */
    async getLanguageByLocale(locale) {
        const language = await models_1.Language.findOne({
            where: { lang_locale: locale }
        });
        if (!language)
            return null;
        return language.get({ plain: true });
    }
    /**
     * Get language by code
     */
    async getLanguageByCode(code) {
        const language = await models_1.Language.findOne({
            where: { lang_code: code }
        });
        if (!language)
            return null;
        return language.get({ plain: true });
    }
    /**
     * Get default language
     */
    async getDefaultLanguage() {
        const language = await models_1.Language.findOne({
            where: { lang_is_default: 1 },
            order: [['lang_order', 'ASC']]
        });
        if (!language)
            return null;
        return language.get({ plain: true });
    }
    /**
     * Create a new language
     */
    async createLanguage(data) {
        // Check if locale already exists
        const existingLanguage = await this.getLanguageByLocale(data.lang_locale);
        if (existingLanguage) {
            throw new Error('Language with this locale already exists');
        }
        // Check if code already exists
        const existingLanguageByCode = await this.getLanguageByCode(data.lang_code);
        if (existingLanguageByCode) {
            throw new Error('Language with this code already exists');
        }
        // If this is set as default, remove default from other languages
        if (data.lang_is_default === 1) {
            await models_1.Language.update({ lang_is_default: 0 }, { where: { lang_is_default: 1 } });
        }
        const language = await models_1.Language.create(data);
        return language.get({ plain: true });
    }
    /**
     * Update an existing language
     */
    async updateLanguage(id, data) {
        const language = await models_1.Language.findByPk(id);
        if (!language)
            return null;
        // If locale is being changed, check for uniqueness
        if (data.lang_locale && data.lang_locale !== language.lang_locale) {
            const existingLanguage = await this.getLanguageByLocale(data.lang_locale);
            if (existingLanguage && existingLanguage.lang_id !== id) {
                throw new Error('Language with this locale already exists');
            }
        }
        // If code is being changed, check for uniqueness
        if (data.lang_code && data.lang_code !== language.lang_code) {
            const existingLanguageByCode = await this.getLanguageByCode(data.lang_code);
            if (existingLanguageByCode && existingLanguageByCode.lang_id !== id) {
                throw new Error('Language with this code already exists');
            }
        }
        // If this is being set as default, remove default from other languages
        if (data.lang_is_default === 1) {
            await models_1.Language.update({ lang_is_default: 0 }, { where: { lang_is_default: 1, lang_id: { $ne: id } } });
        }
        await language.update(data);
        return language.get({ plain: true });
    }
    /**
     * Delete a language
     */
    async deleteLanguage(id) {
        const language = await models_1.Language.findByPk(id);
        if (!language)
            return false;
        // Don't allow deletion of default language
        if (language.lang_is_default === 1) {
            throw new Error('Cannot delete the default language');
        }
        await language.destroy();
        return true;
    }
    /**
     * Set a language as default
     */
    async setDefaultLanguage(id) {
        const language = await models_1.Language.findByPk(id);
        if (!language)
            return null;
        // Remove default from all languages
        await models_1.Language.update({ lang_is_default: 0 }, { where: { lang_is_default: 1 } });
        // Set this language as default
        await language.update({ lang_is_default: 1 });
        return language.get({ plain: true });
    }
    /**
     * Get active languages (for public use)
     */
    async getActiveLanguages() {
        const languages = await models_1.Language.findAll({
            order: [['lang_order', 'ASC'], ['lang_id', 'ASC']]
        });
        return languages.map(language => language.get({ plain: true }));
    }
}
exports.default = new LanguageService();
