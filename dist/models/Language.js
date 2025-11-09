"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// Language model
class Language extends sequelize_1.Model {
    // Define associations if needed
    static associate(models) {
        // No direct associations for languages
    }
}
Language.init({
    lang_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    lang_name: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: false,
    },
    lang_locale: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
    },
    lang_code: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
    },
    lang_flag: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: true,
    },
    lang_is_default: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    lang_order: {
        type: sequelize_1.DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
    },
    lang_is_rtl: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
}, {
    sequelize: database_1.sequelize,
    modelName: 'Language',
    tableName: 'languages',
    timestamps: false,
    indexes: [
        {
            name: 'lang_locale_index',
            fields: ['lang_locale']
        },
        {
            name: 'lang_code_index',
            fields: ['lang_code']
        },
        {
            name: 'lang_is_default_index',
            fields: ['lang_is_default']
        }
    ]
});
exports.default = Language;
