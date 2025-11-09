"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
class PostService {
    /**
     * Get all posts with optional filtering
     */
    async getAllPosts(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const posts = await models_1.Post.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: [
                'id', 'name', 'description', 'content', 'status', 'author_id',
                'author_type', 'is_featured', 'image', 'views', 'format_type', 'created_at'
            ],
            include: [
                {
                    model: models_1.Tag,
                    as: 'tags',
                    attributes: ['id', 'name', 'description'],
                    through: { attributes: [] }
                },
                {
                    model: models_1.Category,
                    as: 'categories',
                    attributes: ['id', 'name', 'description'],
                    through: { attributes: [] }
                }
            ],
            order: [['created_at', 'DESC']]
        });
        return posts.map(post => {
            const result = post.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            return result;
        });
    }
    /**
     * Get post by ID
     */
    async getPostById(id) {
        const post = await models_1.Post.findByPk(id, {
            attributes: [
                'id', 'name', 'description', 'content', 'status', 'author_id',
                'author_type', 'is_featured', 'image', 'views', 'format_type'
            ],
            include: [
                {
                    model: models_1.Tag,
                    as: 'tags',
                    attributes: ['id', 'name', 'description'],
                    through: { attributes: [] }
                },
                {
                    model: models_1.Category,
                    as: 'categories',
                    attributes: ['id', 'name', 'description'],
                    through: { attributes: [] }
                }
            ]
        });
        if (!post)
            return null;
        const result = post.get({ plain: true });
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Create a new post
     */
    async createPost(data) {
        const { tag_ids, category_ids, ...postData } = data;
        const post = await models_1.Post.create(postData);
        // Add tags if provided
        if (tag_ids && tag_ids.length > 0) {
            await this.updatePostTags(post.id, tag_ids);
        }
        // Add categories if provided
        if (category_ids && category_ids.length > 0) {
            await this.updatePostCategories(post.id, category_ids);
        }
        return this.getPostById(post.id);
    }
    /**
     * Update an existing post
     */
    async updatePost(id, data) {
        const { tag_ids, category_ids, ...postData } = data;
        const post = await models_1.Post.findByPk(id);
        if (!post)
            return null;
        await post.update(postData);
        // Update tags if provided
        if (tag_ids !== undefined) {
            await this.updatePostTags(id, tag_ids);
        }
        // Update categories if provided
        if (category_ids !== undefined) {
            await this.updatePostCategories(id, category_ids);
        }
        return this.getPostById(id);
    }
    /**
     * Delete a post
     */
    async deletePost(id) {
        const post = await models_1.Post.findByPk(id);
        if (!post)
            return false;
        // Delete related post-tag and post-category relationships
        await models_1.PostTag.destroy({ where: { post_id: id } });
        await models_1.PostCategory.destroy({ where: { post_id: id } });
        await post.destroy();
        return true;
    }
    /**
     * Search posts by name, description, or content
     */
    async searchPosts(query) {
        const posts = await models_1.Post.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { name: { [sequelize_1.Op.like]: `%${query}%` } },
                    { description: { [sequelize_1.Op.like]: `%${query}%` } },
                    { content: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: [
                'id', 'name', 'description', 'content', 'status', 'author_id',
                'author_type', 'is_featured', 'image', 'views', 'format_type'
            ],
            include: [
                {
                    model: models_1.Tag,
                    as: 'tags',
                    attributes: ['id', 'name', 'description'],
                    through: { attributes: [] }
                },
                {
                    model: models_1.Category,
                    as: 'categories',
                    attributes: ['id', 'name', 'description'],
                    through: { attributes: [] }
                }
            ],
            order: [['created_at', 'DESC']]
        });
        return posts.map(post => {
            const result = post.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            return result;
        });
    }
    /**
     * Get featured posts
     */
    async getFeaturedPosts(limit = 10) {
        const posts = await models_1.Post.findAll({
            where: {
                is_featured: 1,
                status: 'published'
            },
            limit,
            attributes: [
                'id', 'name', 'description', 'content', 'status', 'author_id',
                'author_type', 'is_featured', 'image', 'views', 'format_type'
            ],
            include: [
                {
                    model: models_1.Tag,
                    as: 'tags',
                    attributes: ['id', 'name', 'description'],
                    through: { attributes: [] }
                },
                {
                    model: models_1.Category,
                    as: 'categories',
                    attributes: ['id', 'name', 'description'],
                    through: { attributes: [] }
                }
            ],
            order: [['created_at', 'DESC']]
        });
        return posts.map(post => {
            const result = post.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            return result;
        });
    }
    /**
     * Increment view count for a post
     */
    async incrementViews(id) {
        const post = await models_1.Post.findByPk(id);
        if (!post)
            return null;
        await post.increment('views', { by: 1 });
        return this.getPostById(id);
    }
    /**
     * Update post tags
     */
    async updatePostTags(postId, tagIds) {
        const post = await models_1.Post.findByPk(postId);
        if (!post)
            return null;
        // Remove existing relationships
        await models_1.PostTag.destroy({ where: { post_id: postId } });
        // Add new relationships
        if (tagIds.length > 0) {
            const relationships = tagIds.map(tagId => ({
                post_id: postId,
                tag_id: tagId
            }));
            await models_1.PostTag.bulkCreate(relationships);
        }
        return this.getPostById(postId);
    }
    /**
     * Update post categories
     */
    async updatePostCategories(postId, categoryIds) {
        const post = await models_1.Post.findByPk(postId);
        if (!post)
            return null;
        // Remove existing relationships
        await models_1.PostCategory.destroy({ where: { post_id: postId } });
        // Add new relationships
        if (categoryIds.length > 0) {
            const relationships = categoryIds.map(categoryId => ({
                post_id: postId,
                category_id: categoryId
            }));
            await models_1.PostCategory.bulkCreate(relationships);
        }
        return this.getPostById(postId);
    }
    /**
     * Get published posts
     */
    async getPublishedPosts(limit) {
        const posts = await models_1.Post.findAll({
            where: { status: 'published' },
            limit: limit || undefined,
            attributes: [
                'id', 'name', 'description', 'content', 'status', 'author_id',
                'author_type', 'is_featured', 'image', 'views', 'format_type'
            ],
            include: [
                {
                    model: models_1.Tag,
                    as: 'tags',
                    attributes: ['id', 'name', 'description'],
                    through: { attributes: [] }
                },
                {
                    model: models_1.Category,
                    as: 'categories',
                    attributes: ['id', 'name', 'description'],
                    through: { attributes: [] }
                }
            ],
            order: [['created_at', 'DESC']]
        });
        return posts.map(post => {
            const result = post.get({ plain: true });
            delete result.created_at;
            delete result.updated_at;
            return result;
        });
    }
}
exports.default = new PostService();
