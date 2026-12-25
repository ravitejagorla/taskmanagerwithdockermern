import express from 'express';

export const app = express();

// Built-in middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
import { errorHandler } from './middleware/error.middleware.js';

// Keep this after all routes
app.use(errorHandler);

// Routes
import taskRoutes from './routes/task.routes.js';

app.use('/api/tasks', taskRoutes);

// Default route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Task Manager API is running'
    });
});