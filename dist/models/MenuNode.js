"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const database_1 = require("../config/database");
// MenuNode model
class MenuNode extends sequelize_1.Model {
    // Define associations
    static associate(models) {
        MenuNode.belongsTo(models.Menu, {
            foreignKey: 'menu_id',
            as: 'menu'
        });
        // Self-referencing association for parent-child relationship
        MenuNode.belongsTo(MenuNode, {
            foreignKey: 'parent_id',
            as: 'parent',
            constraints: false // Allows for root nodes (parent_id = 0)
        });
        MenuNode.hasMany(MenuNode, {
            foreignKey: 'parent_id',
            as: 'children',
            constraints: false // Allows for root nodes (parent_id = 0)
        });
    }
}
MenuNode.init({
    id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
    },
    menu_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
    },
    parent_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    reference_id: {
        type: sequelize_1.DataTypes.BIGINT.UNSIGNED,
        allowNull: true,
    },
    reference_type: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: true,
    },
    url: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: true,
    },
    icon_font: {
        type: sequelize_1.DataTypes.STRING(50),
        allowNull: true,
    },
    position: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
        allowNull: false,
        defaultValue: 0,
    },
    title: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: true,
    },
    css_class: {
        type: sequelize_1.DataTypes.STRING(120),
        allowNull: true,
    },
    target: {
        type: sequelize_1.DataTypes.STRING(20),
        allowNull: false,
        defaultValue: '_self',
    },
    has_child: {
        type: sequelize_1.DataTypes.TINYINT.UNSIGNED,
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
}, {
    sequelize: database_1.sequelize,
    modelName: 'MenuNode',
    tableName: 'menu_nodes',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
});
exports.default = MenuNode;
