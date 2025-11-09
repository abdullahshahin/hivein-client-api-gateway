"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// SimpleSlider model
class SimpleSlider extends sequelize_1.Model {
    // Define associations if needed
    static associate(models) {
        if (models.SimpleSliderItem) {
            SimpleSlider.hasMany(models.SimpleSliderItem, {
                foreignKey: 'simple_slider_id',
                as: 'items'
            });
        }
    }
}
SimpleSlider.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: false,
    },
    key: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: false,
    },
    description: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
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
    modelName: 'SimpleSlider',
    tableName: 'simple_sliders',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});
exports.default = SimpleSlider;
