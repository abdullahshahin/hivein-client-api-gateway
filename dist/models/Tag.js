"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// Tag model
class Tag extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        // Many-to-many with Posts through PostTag
        if (models.Post && models.PostTag) {
            Tag.belongsToMany(models.Post, {
                through: models.PostTag,
                foreignKey: 'tag_id',
                otherKey: 'post_id',
                as: 'posts'
            });
        }
    }
}
Tag.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: false,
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
    description: {
        type: sequelize_1.DataTypes.STRING(400),
        allowNull: true,
        defaultValue: '',
    },
    status: {
        type: sequelize_1.DataTypes.STRING(60),
        allowNull: false,
        defaultValue: 'published',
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
    modelName: 'Tag',
    tableName: 'tags',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});
exports.default = Tag;
