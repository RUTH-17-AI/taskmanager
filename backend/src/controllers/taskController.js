const Task = require("../models/Task");

// GET /tasks
const getAllTasks = async (req, res, next) => {
  try {
    const { status } = req.query; // optional filter: ?status=completed|incomplete
    const filter = {};

    if (status === "completed") filter.completed = true;
    else if (status === "incomplete") filter.completed = false;

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ data: tasks });
  } catch (err) {
    next(err);
  }
};

// POST /tasks
const createTask = async (req, res, next) => {
  try {
    const { title } = req.body;

    if (!title || typeof title !== "string" || title.trim().length === 0) {
      return res.status(400).json({ error: "Title is required and must be a non-empty string" });
    }

    const task = await Task.create({ title: title.trim() });
    res.status(201).json({ data: task });
  } catch (err) {
    if (err.name === "ValidationError") {
      const message = Object.values(err.errors).map((e) => e.message).join(", ");
      return res.status(400).json({ error: message });
    }
    next(err);
  }
};

// PATCH /tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { completed, title } = req.body;
    const updates = {};

    if (typeof completed === "boolean") updates.completed = completed;

    if (title !== undefined) {
      if (typeof title !== "string" || title.trim().length === 0) {
        return res.status(400).json({ error: "Title must be a non-empty string" });
      }
      updates.title = title.trim();
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No valid fields provided to update" });
    }

    const task = await Task.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!task) return res.status(404).json({ error: "Task not found" });

    res.json({ data: task });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ error: "Invalid task ID" });
    }
    if (err.name === "ValidationError") {
      const message = Object.values(err.errors).map((e) => e.message).join(", ");
      return res.status(400).json({ error: message });
    }
    next(err);
  }
};

// DELETE /tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);

    if (!task) return res.status(404).json({ error: "Task not found" });

    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    if (err.name === "CastError") {
      return res.status(400).json({ error: "Invalid task ID" });
    }
    next(err);
  }
};

module.exports = { getAllTasks, createTask, updateTask, deleteTask };
