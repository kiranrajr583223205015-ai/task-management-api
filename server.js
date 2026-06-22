const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let tasks = [];

// Create Task
app.post("/tasks", (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      message: "Title and description are required"
    });
  }

  const task = {
    id: tasks.length + 1,
    title,
    description,
    status: "Pending"
  };

  tasks.push(task);

  res.status(201).json({
    message: "Task created successfully",
    task
  });
});

// Get All Tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Update Task
app.put("/tasks/:id", (req, res) => {
  const task = tasks.find(
    t => t.id === parseInt(req.params.id)
  );

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      message: "Title and description are required"
    });
  }

  task.title = title;
  task.description = description;

  res.json({
    message: "Task updated successfully",
    task
  });
});

// Update Task Status
app.patch("/tasks/:id/status", (req, res) => {
  const task = tasks.find(
    t => t.id === parseInt(req.params.id)
  );

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  const { status } = req.body;

  const validStatus = [
    "Pending",
    "In Progress",
    "Completed"
  ];

  if (!validStatus.includes(status)) {
    return res.status(400).json({
      message: "Invalid status"
    });
  }

  task.status = status;

  res.json({
    message: "Task status updated successfully",
    task
  });
});

// Delete Task
app.delete("/tasks/:id", (req, res) => {
  const index = tasks.findIndex(
    t => t.id === parseInt(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  tasks.splice(index, 1);

  res.json({
    message: "Task deleted successfully"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});