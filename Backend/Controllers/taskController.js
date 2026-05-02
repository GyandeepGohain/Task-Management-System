const Task = require("../models/Task");

// @route   POST /api/tasks
// @access  Admin only
const createTask = async (req, res) => {
  const { title, description, assignedTo, status } = req.body;

  try {
    const task = await Task.create({
      title,
      description,
      assignedTo,
      status,
      createdBy: req.user._id,
    });

    const populated = await task.populate("assignedTo", "name email");
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route   GET /api/tasks
// @access  Admin = all tasks | Employee = own tasks
const getTasks = async (req, res) => {
  try {
    const filter =
      req.user.role === "admin" ? {} : { assignedTo: req.user._id };

    const tasks = await Task.find(filter)
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route   GET /api/tasks/:id
// @access  Private
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("assignedTo", "name email")
      .populate("createdBy", "name email");

    if (!task) return res.status(404).json({ message: "Task not found" });

    // Employee can only view their own tasks
    if (
      req.user.role === "employee" &&
      task.assignedTo._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route   PUT /api/tasks/:id
// @access  Admin = full update | Employee = status only
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    if (req.user.role === "employee") {
      // Employee can only update status of their assigned task
      if (task.assignedTo.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Access denied" });
      }
      task.status = req.body.status || task.status;
    } else {
      // Admin can update everything
      task.title = req.body.title || task.title;
      task.description = req.body.description || task.description;
      task.status = req.body.status || task.status;
      task.assignedTo = req.body.assignedTo || task.assignedTo;
    }

    const updated = await task.save();
    await updated.populate("assignedTo", "name email");
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route   DELETE /api/tasks/:id
// @access  Admin only
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };