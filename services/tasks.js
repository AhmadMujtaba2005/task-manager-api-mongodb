const Task = require("../models/tasks");

async function getAllTasks() {
    try {
        const result = await Task.find();
        return result;
    } catch (error) {
        throw error;
    }
}

async function getTaskById(id) {
    try {
        const result = await Task.findById(id);
        return result;
    } catch (error) {
        throw error;
    }
}

async function createTask(task) {
    try {
        const result = await Task.create(task);
        return result;
    } catch (error) {
        throw error;
    }
}

async function updateTask(id, task) {
    try {
        const result = await Task.findByIdAndUpdate(id, task, { new: true });
        return result;
    } catch (error) {
        throw error;
    }
}

async function deleteTask(id) {
    try {
        const result = await Task.findByIdAndDelete(id);
        return result;
    } catch (error) {
        throw error;
    }
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };
