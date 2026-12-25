import { Task } from '../models/task.model.js';
import { redisClient } from '../config/redis.js';

export const getTasks = async (_, res, next) => {
    try {
        const cachedTasks = await redisClient.get('tasks');
        if (cachedTasks) return res.status(200).json(JSON.parse(cachedTasks));
        const tasks = await Task.find();
        await redisClient.set('tasks', JSON.stringify(tasks), { EX: 60 });
        res.status(200).json(tasks);
    } catch (error) {
        next(error);
    }
};

export const getTask = async (req, res, next) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
};

export const createTask = async (req, res, next) => {
    try {
        const { title, description } = req.body;
        if (!title) return res.status(400).json({ message: 'Title is required' });
        const task = await Task.create({ title, description });
        await redisClient.del('tasks');
        res.status(201).json(task);
    } catch (error) {
        next(error);
    }
};

export const updateTask = async (req, res, next) => {
    try {
        const { title, description, status } = req.body;
        const task = await Task.findByIdAndUpdate(req.params.id, { title, description, status }, { returnDocument: 'after', runValidators: true });
        await redisClient.del('tasks');
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.status(200).json(task);
    } catch (error) {
        next(error);
    }
};

export const deleteTask = async (req, res, next) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        await redisClient.del('tasks');
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        next(error);
    }
};
