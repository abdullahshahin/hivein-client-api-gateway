"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// PostTag junction model
class PostTag extends sequelize_1.Model {
    // Define associations if needed
    static associate(models) {
        // This is a junction table, associations are defined in the main models
    }
}
PostTag.init({
    tag_id: {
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
    modelName: 'PostTag',
    tableName: 'post_tags',
    timestamps: false,
    indexes: [
        {
            name: 'post_tags_tag_id_index',
            fields: ['tag_id']
        },
        {
            name: 'post_tags_post_id_index',
            fields: ['post_id']
        }
    ]
});
exports.default = PostTag;
