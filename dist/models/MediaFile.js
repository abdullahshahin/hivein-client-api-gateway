"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// MediaFile model
class MediaFile extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        if (models.MediaFolder) {
            MediaFile.belongsTo(models.MediaFolder, {
                foreignKey: 'folder_id',
                as: 'folder'
            });
        }
        if (models.MediaSetting) {
            MediaFile.hasMany(models.MediaSetting, {
                foreignKey: 'media_id',
                as: 'settings'
            });
        }
    }
}
MediaFile.init({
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
        allowNull: false,
    },
    alt: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    folder_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    mime_type: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: false,
    },
    size: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
    },
    url: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: false,
    },
    options: {
        type: sequelize_1.DataTypes.TEXT,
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
    deleted_at: {
        type: sequelize_1.DataTypes.DATE,
        allowNull: true,
    },
}, {
    sequelize: database_1.sequelize,
    modelName: 'MediaFile',
    tableName: 'media_files',
    timestamps: true,
    paranoid: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
});
exports.default = MediaFile;
