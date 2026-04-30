const express = require("express");
const router = express.Router();
const Task = require ("../models/task");

router.get("/", async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch(err) {
        res.status(500).json({ message: err.message });
    }
});

// POST - create a task
router.post("/", async (req, res) => {
    try {
        const task = new Task(req.body);
        await task.save();
        res.status(201).json(task);
    } catch(err) {
        res.status(500).json({ message: err.message });
    }
});

// GET single task
router.get("/:id", async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if(task) {
            res.json(task);
        } else {
            res.status(404).json({ message: "Task not found" });
        }
    } catch(err) {
        res.status(500).json({ message: err.message });
    }
});

// PUT - update task
router.put("/:id", async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if(task) {
            res.json(task);
        } else {
            res.status(404).json({ message: "Task not found" });
        }
    } catch(err) {
        res.status(500).json({ message: err.message });
    }
});

// DELETE task
router.delete("/:id", async (req, res) => {
    try {
        await Task.findByIdAndDelete(req.params.id);
        res.json({ message: "Task deleted" });
    } catch(err) {
        res.status(500).json({ message: err.message });
    }
});

// PATCH - mark task as complete
router.patch("/:id/complete", async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { completed: true },
            { new: true }
        );
        if(task) {
            res.json(task);
        } else {
            res.status(404).json({ message: "Task not found" });
        }
    } catch(err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
