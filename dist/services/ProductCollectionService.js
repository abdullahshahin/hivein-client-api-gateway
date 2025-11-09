"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const models_1 = require("../models");
const sequelize_1 = require("sequelize");
const helpers_1 = require("../utils/helpers");
class ProductCollectionService {
    /**
     * Get all product collections with optional filtering
     */
    async getAllCollections(options) {
        const { page = 1, limit = 10, filter = {} } = options || {};
        const collections = await models_1.ProductCollection.findAll({
            where: filter,
            offset: (page - 1) * limit,
            limit,
            attributes: ['id', 'name', 'slug', 'description', 'image', 'status', 'is_featured'],
            order: [['id', 'DESC']]
        });
        return collections.map(collection => collection.get({ plain: true }));
    }
    /**
     * Get collection by ID
     */
    async getCollectionById(id) {
        const collection = await models_1.ProductCollection.findByPk(id, {
            attributes: ['id', 'name', 'slug', 'description', 'image', 'status', 'is_featured']
        });
        if (!collection)
            return null;
        return collection.get({ plain: true });
    }
    /**
     * Get collection by slug
     */
    async getCollectionBySlug(slug) {
        const collection = await models_1.ProductCollection.findOne({
            where: { slug },
            attributes: ['id', 'name', 'slug', 'description', 'image', 'status', 'is_featured']
        });
        if (!collection)
            return null;
        return collection.get({ plain: true });
    }
    /**
     * Get collection with products
     */
    async getCollectionWithProducts(id, options) {
        const { page = 1, limit = 10 } = options || {};
        const collection = await models_1.ProductCollection.findByPk(id, {
            attributes: ['id', 'name', 'slug', 'description', 'image', 'status', 'is_featured'],
            include: [
                {
                    model: models_1.Product,
                    as: 'products',
                    attributes: ['id', 'name', 'description', 'status', 'sku', 'price', 'sale_price', 'image', 'is_featured'],
                    through: { attributes: [] },
                    limit
                }
            ]
        });
        if (!collection)
            return null;
        return collection.get({ plain: true });
    }
    /**
     * Create a new collection
     */
    async createCollection(data) {
        // Generate slug if not provided
        if (!data.slug && data.name) {
            data.slug = (0, helpers_1.slugify)(data.name);
        }
        // Check if slug already exists and make it unique if needed
        if (data.slug) {
            const slugExists = await this.getCollectionBySlug(data.slug);
            if (slugExists) {
                // Append a counter to make it unique
                let counter = 1;
                let newSlug = `${data.slug}-${counter}`;
                while (await this.getCollectionBySlug(newSlug)) {
                    counter++;
                    newSlug = `${data.slug}-${counter}`;
                }
                data.slug = newSlug;
            }
        }
        const collection = await models_1.ProductCollection.create(data);
        const result = collection.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Update an existing collection
     */
    async updateCollection(id, data) {
        const collection = await models_1.ProductCollection.findByPk(id);
        if (!collection)
            return null;
        // If slug is being changed, check for uniqueness
        if (data.slug && data.slug !== collection.slug) {
            const slugExists = await this.getCollectionBySlug(data.slug);
            if (slugExists && slugExists.id !== id) {
                // Append a counter to make it unique
                let counter = 1;
                let newSlug = `${data.slug}-${counter}`;
                while (await this.getCollectionBySlug(newSlug)) {
                    counter++;
                    newSlug = `${data.slug}-${counter}`;
                }
                data.slug = newSlug;
            }
        }
        await collection.update(data);
        const result = collection.get({ plain: true });
        // Remove timestamps from response
        delete result.created_at;
        delete result.updated_at;
        return result;
    }
    /**
     * Delete a collection
     */
    async deleteCollection(id) {
        const collection = await models_1.ProductCollection.findByPk(id);
        if (!collection)
            return false;
        await collection.destroy();
        return true;
    }
    /**
     * Search collections by name or description
     */
    async searchCollections(query) {
        const collections = await models_1.ProductCollection.findAll({
            where: {
                [sequelize_1.Op.or]: [
                    { name: { [sequelize_1.Op.like]: `%${query}%` } },
                    { description: { [sequelize_1.Op.like]: `%${query}%` } }
                ]
            },
            attributes: ['id', 'name', 'slug', 'description', 'image', 'status', 'is_featured'],
            order: [['id', 'DESC']]
        });
        return collections.map(collection => collection.get({ plain: true }));
    }
    /**
     * Get featured collections
     */
    async getFeaturedCollections() {
        const collections = await models_1.ProductCollection.findAll({
            where: {
                is_featured: 1,
                status: 'published'
            },
            attributes: ['id', 'name', 'slug', 'description', 'image', 'status', 'is_featured'],
            order: [['id', 'DESC']]
        });
        return collections.map(collection => collection.get({ plain: true }));
    }
    /**
     * Add product to collection
     */
    async addProductToCollection(collectionId, productId) {
        const collection = await models_1.ProductCollection.findByPk(collectionId);
        if (!collection)
            return false;
        await collection.addProduct(productId);
        return true;
    }
    /**
     * Remove product from collection
     */
    async removeProductFromCollection(collectionId, productId) {
        const collection = await models_1.ProductCollection.findByPk(collectionId);
        if (!collection)
            return false;
        await collection.removeProduct(productId);
        return true;
    }
    /**
     * Update collection products
     */
    async updateCollectionProducts(collectionId, productIds) {
        const collection = await models_1.ProductCollection.findByPk(collectionId);
        if (!collection)
            return false;
        // Remove all existing product associations
        await collection.setProducts([]);
        // Add new product associations
        if (productIds.length > 0) {
            await collection.setProducts(productIds);
        }
        return true;
    }
}
exports.default = new ProductCollectionService();
