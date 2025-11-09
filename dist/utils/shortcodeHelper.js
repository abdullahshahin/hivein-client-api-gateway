"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShortcodeHelper = void 0;
const joi_1 = require("joi");
const he_1 = __importDefault(require("he"));
class ShortcodeHelper {
    /**
     * READ OPERATION: Convert shortcode string to JSON array
     * Decodes HTML entities for custom-html content
     */
    static parseShortcodes(content) {
        if (!content || typeof content !== 'string') {
            return [];
        }
        const shortcodes = [];
        // Regex to match shortcodes with content: [name param="value"]content[/name]
        const shortcodeRegex = /\[([a-zA-Z0-9\-_]+)([^\]]*)\](.*?)\[\/\1\]/gs;
        let match;
        while ((match = shortcodeRegex.exec(content)) !== null) {
            const name = match[1];
            const attributesString = match[2].trim();
            const innerContent = match[3]; // Content between opening and closing tags
            const attributes = this.parseAttributes(attributesString);
            // Special handling for custom-html shortcode
            // READ: Decode HTML entities to get proper HTML
            if (name === 'custom-html') {
                attributes.content = this.decodeHtmlEntities(innerContent);
            }
            shortcodes.push({
                name,
                attributes
            });
        }
        return shortcodes;
    }
    /**
     * Parse attributes string into object
     */
    static parseAttributes(attributesString) {
        const attributes = {};
        if (!attributesString) {
            return attributes;
        }
        // Regex to match key="value" or key=value patterns
        const attributeRegex = /(\w+)=(?:"([^"]*)"|'([^']*)'|`([^`]*)`|\[([^\]]*)\]|([^\s]+))/g;
        let match;
        while ((match = attributeRegex.exec(attributesString)) !== null) {
            const key = match[1];
            let value;
            // Determine which capture group matched
            if (match[2] !== undefined) {
                // Double quoted string
                value = this.parseValue(match[2]);
            }
            else if (match[3] !== undefined) {
                // Single quoted string
                value = this.parseValue(match[3]);
            }
            else if (match[4] !== undefined) {
                // Backtick quoted string (for colors, etc.)
                value = match[4];
            }
            else if (match[5] !== undefined) {
                // Array notation [1,2,3]
                value = this.parseArray(match[5]);
            }
            else if (match[6] !== undefined) {
                // Unquoted value
                value = this.parseValue(match[6]);
            }
            else {
                value = '';
            }
            attributes[key] = value;
        }
        return attributes;
    }
    /**
     * Parse individual value with type inference
     */
    static parseValue(value) {
        if (!value)
            return '';
        // Check for boolean-like values
        if (value === 'true' || value === '1')
            return true;
        if (value === 'false' || value === '0')
            return false;
        // Check for numeric values
        if (/^\d+$/.test(value)) {
            return parseInt(value, 10);
        }
        if (/^\d*\.\d+$/.test(value)) {
            return parseFloat(value);
        }
        return value;
    }
    /**
     * Parse array notation [1,2,3] or [item1,item2]
     */
    static parseArray(arrayString) {
        if (!arrayString)
            return [];
        return arrayString.split(',').map(item => {
            const trimmed = item.trim();
            // Try to parse as number first
            if (/^\d+$/.test(trimmed)) {
                return parseInt(trimmed, 10);
            }
            if (/^\d*\.\d+$/.test(trimmed)) {
                return parseFloat(trimmed);
            }
            return trimmed;
        });
    }
    /**
     * WRITE OPERATION: Convert JSON array back to shortcode string
     * Encodes HTML entities for custom-html content
     */
    static generateShortcodes(shortcodes) {
        if (!Array.isArray(shortcodes)) {
            return '';
        }
        return shortcodes.map(shortcode => {
            const { name, attributes } = shortcode;
            // Special handling for custom-html shortcode
            // WRITE: Encode HTML to entities for safe storage
            if (name === 'custom-html') {
                const content = attributes.content || '';
                const encodedContent = this.encodeHtmlEntities(String(content));
                const otherAttributes = { ...attributes };
                delete otherAttributes.content;
                const attributeString = Object.entries(otherAttributes)
                    .map(([key, value]) => {
                    const formattedValue = this.formatValue(value);
                    return `${key}="${formattedValue}"`;
                })
                    .join(' ');
                const attributePart = attributeString ? ` ${attributeString}` : '';
                return `[${name}${attributePart}]${encodedContent}[/${name}]`;
            }
            // Regular shortcode handling
            const attributeString = Object.entries(attributes)
                .map(([key, value]) => {
                const formattedValue = this.formatValue(value);
                return `${key}="${formattedValue}"`;
            })
                .join(' ');
            const attributePart = attributeString ? ` ${attributeString}` : '';
            return `[${name}${attributePart}][/${name}]`;
        }).join(' ');
    }
    /**
     * Format value for shortcode generation
     */
    static formatValue(value) {
        if (Array.isArray(value)) {
            return `${value.join(',')}`;
        }
        if (typeof value === 'boolean') {
            return value ? '1' : '0';
        }
        if (typeof value === 'number') {
            return value.toString();
        }
        if (value instanceof joi_1.object) {
            return JSON.stringify(value);
        }
        // Handle special characters and preserve backticks for colors
        if (typeof value === 'string') {
            if (value.startsWith('`') && value.endsWith('`')) {
                return value; // Preserve backtick notation for colors
            }
            // Escape quotes in string values
            return value.replace(/"/g, '\\"');
        }
        return String(value);
    }
    /**
     * Validate shortcode JSON structure
     */
    static validateShortcodes(shortcodes) {
        if (!Array.isArray(shortcodes)) {
            return false;
        }
        return shortcodes.every(shortcode => {
            return (typeof shortcode === 'object' &&
                shortcode !== null &&
                typeof shortcode.name === 'string' &&
                shortcode.name.length > 0 &&
                typeof shortcode.attributes === 'object' &&
                shortcode.attributes !== null);
        });
    }
    /**
     * Safely parse shortcodes with error handling
     */
    static safeParseShortcodes(content) {
        const errors = [];
        try {
            const shortcodes = this.parseShortcodes(content);
            return { shortcodes, errors };
        }
        catch (error) {
            errors.push(`Parsing error: ${error instanceof Error ? error.message : 'Unknown error'}`);
            return { shortcodes: [], errors };
        }
    }
    /**
     * Safely generate shortcodes with error handling
     */
    static safeGenerateShortcodes(shortcodes) {
        const errors = [];
        try {
            if (!this.validateShortcodes(shortcodes)) {
                errors.push('Invalid shortcode structure');
                return { content: '', errors };
            }
            const content = this.generateShortcodes(shortcodes);
            return { content, errors };
        }
        catch (error) {
            errors.push(`Generation error: ${error instanceof Error ? error.message : 'Unknown error'}`);
            return { content: '', errors };
        }
    }
    static decodeHtmlEntities(text) {
        return he_1.default.decode(text);
    }
    static encodeHtmlEntities(text) {
        return he_1.default.encode(text);
    }
}
exports.ShortcodeHelper = ShortcodeHelper;
