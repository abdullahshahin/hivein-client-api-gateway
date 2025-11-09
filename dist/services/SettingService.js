"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class SettingService {
    /**
     * Get all settings with optional filtering
     */
    async getAllSettings(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const settings = await models_1.Setting.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'key', 'value'],
            order: [['key', 'ASC']]
        });
        return settings.map(setting => setting.get({ plain: true }));
    }
    /**
     * Get setting by ID
     */
    async getSettingById(id) {
        const setting = await models_1.Setting.findByPk(id, {
            attributes: ['id', 'key', 'value']
        });
        if (!setting)
            return null;
        return setting.get({ plain: true });
    }
    /**
     * Get setting by key
     */
    async getSettingByKey(key) {
        const setting = await models_1.Setting.findOne({
            where: { key },
            attributes: ['id', 'key', 'value']
        });
        if (!setting)
            return null;
        return setting.get({ plain: true });
    }
    /**
     * Create a new setting
     */
    async createSetting(data) {
        const setting = await models_1.Setting.create(data);
        const result = setting.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing setting
     */
    async updateSetting(id, data) {
        const setting = await models_1.Setting.findByPk(id);
        if (!setting)
            return null;
        await setting.update(data);
        const result = setting.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete a setting
     */
    async deleteSetting(id) {
        const setting = await models_1.Setting.findByPk(id);
        if (!setting)
            return false;
        await setting.destroy();
        return true;
    }
    /**
     * Search settings by key or value
     */
    async searchSettings(query) {
        const settings = await models_1.Setting.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { key: { [sequelize_1.Op.like]: `%${query}%` } },
                    { value: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: ['id', 'key', 'value']
        });
        return settings.map(setting => setting.get({ plain: true }));
    }
}
exports.default = new SettingService();
