const express = require("express");
const Task = require("../models/Task");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

/* CREATE TASK */
router.post("/", protect, async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    user: req.user
  });

  res.status(201).json(task);
});

/* GET ALL TASKS */
router.get("/", protect, async (req, res) => {
  const tasks = await Task.find({ user: req.user });
  res.json(tasks);
});

/* UPDATE TASK */
router.put("/:id", protect, async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task || task.user.toString() !== req.user) {
    return res.status(404).json({ message: "Task not found" });
  }

  task.title = req.body.title ?? task.title;
  task.completed = req.body.completed ?? task.completed;

  await task.save();
  res.json(task);
});

/* DELETE TASK */
router.delete("/:id", protect, async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task || task.user.toString() !== req.user) {
    return res.status(404).json({ message: "Task not found" });
  }

  await task.deleteOne();
  res.json({ message: "Task deleted" });
});

module.exports = router;
