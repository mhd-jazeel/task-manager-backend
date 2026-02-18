const auth = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();
const Task = require("../models/Task");



// GET all tasks
router.get("/",auth ,async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// POST create new task
router.post("/", async (req, res) => {
  try {
    if (!req.body.title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const newTask = new Task({
      title: req.body.title,
      user: req.user.id
    });

    const savedTask = await newTask.save({ user: req.user.id });
    res.status(201).json(savedTask);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});



// PUT update task
router.put("/:id", async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// DELETE task
router.delete("/:id", async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
