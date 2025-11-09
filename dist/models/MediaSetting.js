"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// MediaSetting model
class MediaSetting extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        if (models.MediaFile) {
            MediaSetting.belongsTo(models.MediaFile, {
                foreignKey: 'media_id',
                as: 'media'
            });
        }
    }
}
MediaSetting.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    key: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: false,
    },
    value: {
        type: sequelize_1.DataTypes.TEXT,
        allowNull: true,
    },
    media_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: true,
    },
    user_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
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
    modelName: 'MediaSetting',
    tableName: 'media_settings',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});
exports.default = MediaSetting;
