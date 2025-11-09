import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

// Interface for Language attributes
export interface LanguageAttributes {
  lang_id: number;
  lang_name: string;
  lang_locale: string;
  lang_code: string;
  lang_flag?: string | null;
  lang_is_default: number;
  lang_order: number;
  lang_is_rtl: number;
}

// Interface for Language creation attributes
export interface LanguageCreationAttributes extends Optional<LanguageAttributes, 'lang_id' | 'lang_is_default' | 'lang_order' | 'lang_is_rtl'> {}

// Language model
class Language extends Model<LanguageAttributes, LanguageCreationAttributes> implements LanguageAttributes {
  public lang_id!: number;
  public lang_name!: string;
  public lang_locale!: string;
  public lang_code!: string;
  public lang_flag!: string | null;
  public lang_is_default!: number;
  public lang_order!: number;
  public lang_is_rtl!: number;

  // Define associations if needed
  public static associate(models: any): void {
    // No direct associations for languages
  }
}

Language.init(
  {
    lang_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    lang_name: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    lang_locale: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    lang_code: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    lang_flag: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    lang_is_default: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
    lang_order: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    lang_is_rtl: {
      type: DataTypes.TINYINT.UNSIGNED,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    sequelize,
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
  }
);

export default Language;