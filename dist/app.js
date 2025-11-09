"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const dotenv_1 = __importDefault(require("dotenv"));
const routes_1 = __importDefault(require("./routes"));
const database_1 = require("./config/database");
const models_1 = require("./models");
const swagger_1 = __importDefault(require("./config/swagger"));
const errorHandler_1 = require("./middleware/errorHandler");
const staticFiles_1 = require("./middleware/staticFiles");
// Load environment variables
dotenv_1.default.config();
// Initialize Express application
const app = (0, express_1.default)();
const port = process.env.PORT || 3000;
// Set up middleware
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Setup static file serving for uploads
(0, staticFiles_1.serveStaticFiles)(app);
// File download endpoint with security
app.get('/uploads/download/*', staticFiles_1.secureFileAccess, staticFiles_1.downloadFile);
// Swagger API documentation
app.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.default));
// Routes
app.use(routes_1.default);
// Error handling middleware
app.use(errorHandler_1.errorHandler);
// Handle 404 routes
app.use(errorHandler_1.notFoundHandler);
// Start the server
const startServer = async () => {
    try {
        // Test database connection
        await (0, database_1.testConnection)();
        // Sync database models (only in development)
        if (process.env.NODE_ENV === 'development') {
            // await sequelize.sync({ alter: true });
            console.log('Database synchronized');
        }
        // Set up model associations
        (0, models_1.setupAssociations)();
        // Start listening
        app.listen(port, () => {
            console.log(`Server running on port ${port}`);
            console.log(`API Documentation: http://localhost:${port}/api-docs`);
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};
// Run the server
startServer();
