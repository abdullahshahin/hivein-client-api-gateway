import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import dotenv from 'dotenv';

import routes from './routes';
import { testConnection, sequelize } from './config/database';
import { setupAssociations } from './models';
import swaggerSpec from './config/swagger';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { serveStaticFiles, secureFileAccess, downloadFile } from './middleware/staticFiles';

// Load environment variables
dotenv.config();

// Initialize Express application
const app: Express = express();
const port = process.env.PORT || 3000;

// Set up middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Setup static file serving for uploads
serveStaticFiles(app);

// File download endpoint with security
app.get('/uploads/download/*', secureFileAccess, downloadFile);

// Swagger API documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use(routes);

// Error handling middleware
app.use(errorHandler);

// Handle 404 routes
app.use(notFoundHandler);

// Start the server
const startServer = async (): Promise<void> => {
  try {
    // Test database connection
    await testConnection();
    
    // Sync database models (only in development)
    if (process.env.NODE_ENV === 'development') {
      // await sequelize.sync({ alter: true });
      console.log('Database synchronized');
    }
    
    // Set up model associations
    setupAssociations();
    
    // Start listening
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
      console.log(`API Documentation: http://localhost:${port}/api-docs`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Run the server
startServer();