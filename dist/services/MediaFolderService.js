"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class MediaFolderService {
    async getAllFolders(options) {
        const { page = 1, limit = 20, filter = {} } = options || {};
        const folders = await models_1.MediaFolder.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
            order: [['created_at', 'DESC']]
        });
        return folders.map(folder => folder.get({ plain: true }));
    }
    async getFolderById(id) {
        const folder = await models_1.MediaFolder.findByPk(id, {
            attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
            include: [
                {
                    model: models_1.MediaFolder,
                    as: 'parent',
                    attributes: ['id', 'name', 'slug', 'parent_id'],
                    required: false
                },
                {
                    model: models_1.MediaFolder,
                    as: 'children',
                    attributes: ['id', 'name', 'slug', 'color'],
                    required: false
                }
            ]
        });
        if (!folder)
            return null;
        const folderResponse = folder.get({ plain: true });
        folderResponse.fullPath = this.resolveFullPath(folder);
        return folderResponse;
    }
    resolveFullPath(res) {
        if (res != undefined && res.parent) {
            return `${this.resolveFullPath(res.parent)}/${res.name}`;
        }
        return res.name || "";
    }
    async getFolderWithFiles(id) {
        const folder = await models_1.MediaFolder.findByPk(id, {
            attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
            include: [
                {
                    model: models_1.MediaFile,
                    as: 'files',
                    attributes: ['id', 'name', 'alt', 'mime_type', 'size', 'url'],
                    required: false
                },
                {
                    model: models_1.MediaFolder,
                    as: 'children',
                    attributes: ['id', 'name', 'slug', 'color'],
                    required: false
                }
            ]
        });
        if (!folder)
            return null;
        return folder.get({ plain: true });
    }
    async getFolderHierarchy() {
        const rootFolders = await models_1.MediaFolder.findAll({
            where: { parent_id: 0 },
            attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
            include: [
                {
                    model: models_1.MediaFolder,
                    as: 'children',
                    attributes: ['id', 'name', 'slug', 'color', 'parent_id'],
                    required: false,
                    include: [
                        {
                            model: models_1.MediaFolder,
                            as: 'children',
                            attributes: ['id', 'name', 'slug', 'color', 'parent_id'],
                            required: false
                        }
                    ]
                }
            ],
            order: [['created_at', 'ASC']]
        });
        return rootFolders.map(folder => folder.get({ plain: true }));
    }
    async getFoldersByUser(userId) {
        const folders = await models_1.MediaFolder.findAll({
            where: { user_id: userId },
            attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
            include: [
                {
                    model: models_1.MediaFolder,
                    as: 'parent',
                    attributes: ['id', 'name', 'slug'],
                    required: false
                }
            ],
            order: [['created_at', 'DESC']]
        });
        return folders.map(folder => folder.get({ plain: true }));
    }
    async getRootFolders(userId) {
        const whereClause = { parent_id: 0 };
        if (userId)
            whereClause.user_id = userId;
        const folders = await models_1.MediaFolder.findAll({
            where: whereClause,
            attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
            order: [['created_at', 'ASC']]
        });
        return folders.map(folder => folder.get({ plain: true }));
    }
    async createFolder(data) {
        const folder = await models_1.MediaFolder.create(data);
        const result = folder.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        delete result.deleted_at;
        return result;
    }
    async updateFolder(id, data) {
        const folder = await models_1.MediaFolder.findByPk(id);
        if (!folder)
            return null;
        await folder.update(data);
        const result = folder.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        delete result.deleted_at;
        return result;
    }
    async deleteFolder(id) {
        const folder = await models_1.MediaFolder.findByPk(id);
        if (!folder)
            return false;
        // Move files to parent folder or root
        await models_1.MediaFile.update({ folder_id: folder.parent_id }, { where: { folder_id: id } });
        // Move child folders to parent folder or root
        await models_1.MediaFolder.update({ parent_id: folder.parent_id }, { where: { parent_id: id } });
        await folder.destroy();
        return true;
    }
    async searchFolders(query) {
        const folders = await models_1.MediaFolder.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { name: { [sequelize_1.Op.like]: `%${query}%` } },
                    { slug: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: ['id', 'user_id', 'name', 'color', 'slug', 'parent_id'],
            include: [
                {
                    model: models_1.MediaFolder,
                    as: 'parent',
                    attributes: ['id', 'name', 'slug'],
                    required: false
                }
            ],
            order: [['created_at', 'DESC']]
        });
        return folders.map(folder => folder.get({ plain: true }));
    }
}
exports.default = new MediaFolderService();
