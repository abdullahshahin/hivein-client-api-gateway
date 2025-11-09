"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// MediaFolder model
class MediaFolder extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        if (models.MediaFile) {
            MediaFolder.hasMany(models.MediaFile, {
                foreignKey: 'folder_id',
                as: 'files'
            });
        }
        // Self-referential associations for hierarchical structure
        MediaFolder.hasMany(MediaFolder, {
            foreignKey: 'parent_id',
            as: 'children'
        });
        MediaFolder.belongsTo(MediaFolder, {
            foreignKey: 'parent_id',
            as: 'parent'
        });
    }
}
MediaFolder.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    user_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    color: {
        type: sequelize_1.DataTypes.STRING(250),
        allowNull: true,
    },
    slug: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    parent_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    created_at: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    updated_at: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
    deleted_at: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
}, {
    sequelize: database_1.sequelize,
    modelName: 'MediaFolder',
    tableName: 'media_folders',
    timestamps: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
});
exports.default = MediaFolder;
