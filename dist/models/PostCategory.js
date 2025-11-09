"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// PostCategory junction model
class PostCategory extends sequelize_1.Model {
    // Define associations if needed
    static associate(models) {
        // This is a junction table, associations are defined in the main models
    }
}
PostCategory.init({
    category_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        primaryKey: true,
    },
    post_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        primaryKey: true,
    },
}, {
    sequelize: database_1.sequelize,
    modelName: 'PostCategory',
    tableName: 'post_categories',
    timestamps: false,
    indexes: [
        {
            name: 'post_categories_category_id_index',
            fields: ['category_id']
        },
        {
            name: 'post_categories_post_id_index',
            fields: ['post_id']
        }
    ]
});
exports.default = PostCategory;
