/**
 * In-memory task store for Day 29.
 * Day 30 replaces this with MongoDB + Mongoose.
 */

let tasks = [
  { id: "1", title: "Learn Express routing", completed: false },
  { id: "2", title: "Build REST endpoints", completed: false },
];

let nextId = 3;

function listTasks() {
  return tasks;
}

function findTaskById(id) {
  return tasks.find((t) => t.id === id);
}

function createTask({ title, completed = false }) {
  const task = { id: String(nextId++), title, completed };
  tasks.push(task);
  return task;
}

function updateTask(id, updates) {
  const task = findTaskById(id);
  if (!task) return null;
  if (updates.title !== undefined) task.title = updates.title;
  if (updates.completed !== undefined) task.completed = updates.completed;
  return task;
}

function deleteTask(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

module.exports = {
  listTasks,
  findTaskById,
  createTask,
  updateTask,
  deleteTask,
};
