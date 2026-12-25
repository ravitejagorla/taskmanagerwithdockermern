let tasks = [];
let nextId = 1;

// GET all tasks
export const getTasks = (req, res) => {
    res.status(200).json(tasks);
};

// GET a single task
export const getTask = (req, res) => {
    const task = tasks.find(
        task => task.id === Number(req.params.id)
    );

    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    res.status(200).json(task);
};

// CREATE a task
export const createTask = (req, res) => {
    const { title, description } = req.body;

    if (!title) {
        return res.status(400).json({
            message: 'Title is required'
        });
    }

    const task = {
        id: nextId++,
        title,
        description: description || '',
        status: 'pending'
    };

    tasks.push(task);

    res.status(201).json(task);
};

// UPDATE a task
export const updateTask = (req, res) => {
    const task = tasks.find(
        task => task.id === Number(req.params.id)
    );

    if (!task) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    const { title, description, status } = req.body;

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;

    res.status(200).json(task);
};

// DELETE a task
export const deleteTask = (req, res) => {
    const taskIndex = tasks.findIndex(
        task => task.id === Number(req.params.id)
    );

    if (taskIndex === -1) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    tasks.splice(taskIndex, 1);

    res.status(200).json({
        message: 'Task deleted successfully'
    });
};