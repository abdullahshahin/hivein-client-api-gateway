"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// Post model
class Post extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // Many-to-many with Tags through PostTag
        if (models.Tag && models.PostTag) {
            Post.belongsToMany(models.Tag, {
                through: models.PostTag,
                foreignKey: 'post_id',
                otherKey: 'tag_id',
                as: 'tags'
            });
        }
        // Many-to-many with Categories through PostCategory
        if (models.Category && models.PostCategory) {
            Post.belongsToMany(models.Category, {
                through: models.PostCategory,
                foreignKey: 'post_id',
                otherKey: 'category_id',
                as: 'categories'
            });
        }
    }
}
Post.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.STRING(400),
        allowNull: true,
    },
    content: {
        type: sequelize_1.DataTypes.TEXT('long'),
        allowNull: true,
    },
    status: {
        type: sequelize_1.DataTypes.STRING(60),
        allowNull: false,
        defaultValue: 'published',
    },
    author_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: true,
    },
    author_type: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: false,
        defaultValue: 'Botble\\ACL\\Models\\User',
    },
    is_featured: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    image: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    views: {
        type: sequelize_1.DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    format_type: {
        type: sequelize_1.DataTypes.STRING(30),
        allowNull: true,
    },
    created_at: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    updated_at: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
}, {
    sequelize: database_1.sequelize,
    modelName: 'Post',
    tableName: 'posts',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            name: 'posts_status_index',
            fields: ['status']
        },
        {
            name: 'posts_author_id_index',
            fields: ['author_id']
        },
        {
            name: 'posts_author_type_index',
            fields: ['author_type']
        },
        {
            name: 'posts_created_at_index',
            fields: ['created_at']
        }
    ]
});
exports.default = Post;
