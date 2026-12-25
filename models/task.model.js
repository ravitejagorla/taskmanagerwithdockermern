import { model, Schema } from 'mongoose';

export const Task = model(
    'Task',
    new Schema({
        title: { type: String, required: true, trim: true },
        description: { type: String, default: '' },
        status: { type: String, enum: ['pending', 'in-progress', 'completed'], default: 'pending' }
    }, { timestamps: true })
);