"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class AdService {
    /**
     * Get all ads with optional filtering
     */
    async getAllAds(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const ads = await models_1.Ad.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: [
                'id', 'name', 'expired_at', 'location', 'key', 'image', 'url',
                'clicked', 'order', 'status', 'open_in_new_tab', 'tablet_image', 'mobile_image'
            ],
            order: [['order', 'ASC'], ['id', 'ASC']]
        });
        return ads.map(ad => ad.get({ plain: true }));
    }
    /**
     * Get ad by ID
     */
    async getAdById(id) {
        const ad = await models_1.Ad.findByPk(id, {
            attributes: [
                'id', 'name', 'expired_at', 'location', 'key', 'image', 'url',
                'clicked', 'order', 'status', 'open_in_new_tab', 'tablet_image', 'mobile_image'
            ]
        });
        if (!ad)
            return null;
        return ad.get({ plain: true });
    }
    /**
     * Get ad by key
     */
    async getAdByKey(key) {
        const ad = await models_1.Ad.findOne({
            where: { key },
            attributes: [
                'id', 'name', 'expired_at', 'location', 'key', 'image', 'url',
                'clicked', 'order', 'status', 'open_in_new_tab', 'tablet_image', 'mobile_image'
            ]
        });
        if (!ad)
            return null;
        return ad.get({ plain: true });
    }
    /**
     * Get ads by location
     */
    async getAdsByLocation(location) {
        const ads = await models_1.Ad.findAll({
            where: {
                location,
                status: 'published'
            },
            attributes: [
                'id', 'name', 'expired_at', 'location', 'key', 'image', 'url',
                'clicked', 'order', 'status', 'open_in_new_tab', 'tablet_image', 'mobile_image'
            ],
            order: [['order', 'ASC'], ['id', 'ASC']]
        });
        return ads.map(ad => ad.get({ plain: true }));
    }
    /**
     * Get active ads (published and not expired)
     */
    async getActiveAds() {
        const currentDate = new Date();
        const ads = await models_1.Ad.findAll({
            where: {
                status: 'published',
                [sequelize_1.Op.or]: [
                    { expired_at: null },
                    { expired_at: { [sequelize_1.Op.gt]: currentDate } }
                ]
            },
            attributes: [
                'id', 'name', 'expired_at', 'location', 'key', 'image', 'url',
                'clicked', 'order', 'status', 'open_in_new_tab', 'tablet_image', 'mobile_image'
            ],
            order: [['order', 'ASC'], ['id', 'ASC']]
        });
        return ads.map(ad => ad.get({ plain: true }));
    }
    /**
     * Create a new ad
     */
    async createAd(data) {
        // Check if key already exists
        const existingAd = await this.getAdByKey(data.key);
        if (existingAd) {
            throw new Error('Ad with this key already exists');
        }
        const ad = await models_1.Ad.create(data);
        const result = ad.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing ad
     */
    async updateAd(id, data) {
        const ad = await models_1.Ad.findByPk(id);
        if (!ad)
            return null;
        // If key is being changed, check for uniqueness
        if (data.key && data.key !== ad.key) {
            const existingAd = await this.getAdByKey(data.key);
            if (existingAd && existingAd.id !== id) {
                throw new Error('Ad with this key already exists');
            }
        }
        await ad.update(data);
        const result = ad.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete an ad
     */
    async deleteAd(id) {
        const ad = await models_1.Ad.findByPk(id);
        if (!ad)
            return false;
        await ad.destroy();
        return true;
    }
    /**
     * Search ads by name or key
     */
    async searchAds(query) {
        const ads = await models_1.Ad.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { name: { [sequelize_1.Op.like]: `%${query}%` } },
                    { key: { [sequelize_1.Op.like]: `%${query}%` } },
                    { location: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: [
                'id', 'name', 'expired_at', 'location', 'key', 'image', 'url',
                'clicked', 'order', 'status', 'open_in_new_tab', 'tablet_image', 'mobile_image'
            ],
            order: [['order', 'ASC'], ['id', 'ASC']]
        });
        return ads.map(ad => ad.get({ plain: true }));
    }
    /**
     * Increment click count for an ad
     */
    async incrementClick(id) {
        const ad = await models_1.Ad.findByPk(id);
        if (!ad)
            return null;
        await ad.increment('clicked', { by: 1 });
        await ad.reload(); // Reload to get updated data
        const result = ad.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
}
exports.default = new AdService();
