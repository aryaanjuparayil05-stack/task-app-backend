const express = require("express");
const router = express.Router();

let tasks = [
  {
    _id: "1",
    title: "Sample Task 1",
    description: "Testing",
    status: "pending",
    priority: "high",
    dueDate: "2026-06-20",
  },
  {
    _id: "2",
    title: "Sample Task 2",
    description: "Testing CRUD",
    status: "completed",
    priority: "medium",
    dueDate: "2026-06-21",
  }
];

// GET
router.get("/", (req, res) => {
  res.json(tasks);
});

// CREATE
router.post("/", (req, res) => {
  const newTask = {
    _id: Date.now().toString(),
    status: "pending",
    ...req.body,
  };

  tasks.push(newTask);
  res.json(newTask);
});

// UPDATE
router.put("/:id", (req, res) => {
  tasks = tasks.map((t) =>
    t._id === req.params.id ? { ...t, ...req.body } : t
  );

  res.json({ message: "Updated" });
});

// DELETE
router.delete("/:id", (req, res) => {
  tasks = tasks.filter((t) => t._id !== req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;