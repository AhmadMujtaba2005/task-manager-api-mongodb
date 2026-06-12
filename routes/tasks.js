const express = require("express");
const store = require("../data/store");
const { getAllTasks, getTasksById, createTasks, updateTasks, deleteTasks } = require("../controllers/tasks");

const router = express.Router();

// GET /api/tasks — list all tasks
router.get("/", getAllTasks);

// GET /api/tasks/:id — single task or 404
router.get("/:id", getTasksById);

// POST /api/tasks — create task (title required)
router.post("/", createTasks);

// PUT /api/tasks/:id — update task
router.put("/:id", updateTasks);

// DELETE /api/tasks/:id — remove task
router.delete("/:id", deleteTasks);

module.exports = router;
