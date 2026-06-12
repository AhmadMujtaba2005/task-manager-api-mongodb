/**
 * Day 29 — Express REST API (in-memory)
 *
 * Run: npm install && npm start
 * Test: http://localhost:3000/api/tasks
 */

const express = require("express");
const tasksRouter = require("./routes/tasks");
const errorHandler = require("./middleware/errorHandler");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Parse JSON request bodies
app.use(express.json());

// Mount tasks router at /api/tasks
app.use("/api/tasks", tasksRouter);

// Health check (already done — use as a smoke test)
app.get("/health", (req, res) => {
  res.json({ ok: true, service: "tasks-api" });
});

// Register errorHandler as the last middleware
app.use(errorHandler);

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err => {
    console.log("Error in connection to MongoDb", err)
  }))

app.listen(PORT, () => {
  console.log(`Tasks API running at http://localhost:${PORT}`);
});

module.exports = app;
