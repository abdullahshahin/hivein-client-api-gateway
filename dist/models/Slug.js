"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// Slug model
class Slug extends sequelize_1.Model {
    // Define associations if needed
    static associate(models) {
        // Dynamic associations are handled at runtime based on reference_type
    }
}
Slug.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    key: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: false,
    },
    reference_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
    },
    reference_type: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: false,
    },
    prefix: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: true,
        defaultValue: '',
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
    modelName: 'Slug',
    tableName: 'slugs',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            name: 'slugs_reference_id_index',
            fields: ['reference_id']
        },
        {
            name: 'slugs_key_index',
            fields: ['key']
        },
        {
            name: 'slugs_prefix_index',
            fields: ['prefix']
        },
        {
            name: 'slugs_reference_index',
            fields: ['reference_id', 'reference_type']
        }
    ]
});
exports.default = Slug;
