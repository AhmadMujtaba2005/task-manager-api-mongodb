const store = require("../data/store");
const tasksServices = require("../services/tasks");


async function getAllTasks(req, res) {
    try {
        const result = await tasksServices.getAllTasks();
        res.json({ data: result, msg: "tasks fetched successfully" });
    } catch (err) {
        throw err;
    }
}

async function getTasksById(req, res) {
    try {
        const result = await tasksServices.getTaskById(req.params.id);
        if (!result) return res.status(404).json({ error: "Task not found" });
        res.json({ data: result, msg: "task fetched successfully" });
    } catch (err) {
        throw err;
    }
}

async function createTasks(req, res) {
    try {
        const { title, completed } = req.body;
        if (!title || !title.trim()) return res.status(400).json({ error: "title is required" });
        const result = await tasksServices.createTask({ title, completed });
        res.json({ data: result, msg: "task created successfully" });
    } catch (err) {
        throw err;
    }
}

async function updateTasks(req, res) {
    try {
        const { title, completed } = req.body;
        const result = await tasksServices.updateTask(req.params.id, { title, completed });
        res.json({ data: result, msg: "task updated successfully" });
    } catch (err) {
        throw err;
    }
}

async function deleteTasks(req, res) {
    try {
        const result = await tasksServices.deleteTask(req.params.id);
        if (!result) return res.status(404).json({ error: "Task not found" });
        res.json({ data: result, msg: "task deleted successfully" });
    } catch (err) {
        throw err;
    }
}

module.exports = {
    getAllTasks,
    getTasksById,
    createTasks,
    updateTasks,
    deleteTasks
};
