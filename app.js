import express from 'express';
import taskRoutes from './routes/task.routes.js';
import { errorHandler } from './middleware/error.middleware.js';

export const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/tasks', taskRoutes);
app.get('/', (_, res) => res.status(200).json({ message: 'Task Manager API is running' }));
app.use((_, res) => res.status(404).json({ message: 'Route not found' }));
app.use(errorHandler);