"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class MediaSettingService {
    async getAllSettings(options) {
        const { page = 1, limit = 20, filter = {} } = options || {};
        const settings = await models_1.MediaSetting.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'key', 'value', 'media_id', 'user_id'],
            include: [
                {
                    model: models_1.MediaFile,
                    as: 'media',
                    attributes: ['id', 'name', 'url'],
                    required: false
                }
            ],
            order: [['created_at', 'DESC']]
        });
        return settings.map(setting => setting.get({ plain: true }));
    }
    async getSettingById(id) {
        const setting = await models_1.MediaSetting.findByPk(id, {
            attributes: ['id', 'key', 'value', 'media_id', 'user_id'],
            include: [
                {
                    model: models_1.MediaFile,
                    as: 'media',
                    attributes: ['id', 'name', 'url'],
                    required: false
                }
            ]
        });
        if (!setting)
            return null;
        return setting.get({ plain: true });
    }
    async getSettingByKey(key) {
        const setting = await models_1.MediaSetting.findOne({
            where: { key },
            attributes: ['id', 'key', 'value', 'media_id', 'user_id'],
            include: [
                {
                    model: models_1.MediaFile,
                    as: 'media',
                    attributes: ['id', 'name', 'url'],
                    required: false
                }
            ]
        });
        if (!setting)
            return null;
        return setting.get({ plain: true });
    }
    async getSettingsByMedia(mediaId) {
        const settings = await models_1.MediaSetting.findAll({
            where: { media_id: mediaId },
            attributes: ['id', 'key', 'value', 'media_id', 'user_id'],
            order: [['key', 'ASC']]
        });
        return settings.map(setting => setting.get({ plain: true }));
    }
    async getSettingsByUser(userId) {
        const settings = await models_1.MediaSetting.findAll({
            where: { user_id: userId },
            attributes: ['id', 'key', 'value', 'media_id', 'user_id'],
            include: [
                {
                    model: models_1.MediaFile,
                    as: 'media',
                    attributes: ['id', 'name', 'url'],
                    required: false
                }
            ],
            order: [['key', 'ASC']]
        });
        return settings.map(setting => setting.get({ plain: true }));
    }
    async createSetting(data) {
        const setting = await models_1.MediaSetting.create(data);
        const result = setting.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    async updateSetting(id, data) {
        const setting = await models_1.MediaSetting.findByPk(id);
        if (!setting)
            return null;
        await setting.update(data);
        const result = setting.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    async updateSettingByKey(key, value, mediaId, userId) {
        const whereClause = { key };
        if (mediaId !== undefined)
            whereClause.media_id = mediaId;
        if (userId !== undefined)
            whereClause.user_id = userId;
        const [setting, created] = await models_1.MediaSetting.findOrCreate({
            where: whereClause,
            defaults: {
                key,
                value,
                media_id: mediaId || null,
                user_id: userId || null
            }
        });
        if (!created) {
            await setting.update({ value });
        }
        const result = setting.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    async deleteSetting(id) {
        const setting = await models_1.MediaSetting.findByPk(id);
        if (!setting)
            return false;
        await setting.destroy();
        return true;
    }
    async deleteSettingByKey(key, mediaId, userId) {
        const whereClause = { key };
        if (mediaId !== undefined)
            whereClause.media_id = mediaId;
        if (userId !== undefined)
            whereClause.user_id = userId;
        const deletedCount = await models_1.MediaSetting.destroy({
            where: whereClause
        });
        return deletedCount > 0;
    }
    async searchSettings(query) {
        const settings = await models_1.MediaSetting.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { key: { [sequelize_1.Op.like]: `%${query}%` } },
                    { value: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: ['id', 'key', 'value', 'media_id', 'user_id'],
            include: [
                {
                    model: models_1.MediaFile,
                    as: 'media',
                    attributes: ['id', 'name', 'url'],
                    required: false
                }
            ],
            order: [['key', 'ASC']]
        });
        return settings.map(setting => setting.get({ plain: true }));
    }
}
exports.default = new MediaSettingService();
