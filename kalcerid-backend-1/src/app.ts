import express from 'express';
import { setupRoutes } from './routes';
import { setupMiddlewares } from './middlewares';
import { connectToDatabase } from './config';

const app = express();

// Connect to the database
connectToDatabase();

// Set up middlewares
setupMiddlewares(app);

// Set up routes
setupRoutes(app);

export default app;