// ---------------------------------------------------------------------------
// Task routes
// ---------------------------------------------------------------------------
// This file defines WHAT URLs exist and WHAT HTTP methods they respond to.
// It does NOT contain business logic -- that lives in the service.
//
// This separation matters because:
//   - Routes are easy to scan and understand at a glance
//   - Controller logic can be tested independently
//   - If you need to change URL structure, you only touch this file
//   - If you need to change business logic, you only touch the service
// ---------------------------------------------------------------------------

const express = require("express");
const router = express.Router();
const taskController = require("../controller/taskController");

// GET    /api/tasks/       -> List all tasks
// POST   /api/tasks/       -> Create a new task
// GET    /api/tasks/:id   -> Get a specific task
// PUT    /api/tasks/:id   -> Update a specific task
// DELETE /api/tasks/:id   -> Delete a specific task

router.get("/", taskController.getAllTasks);
// router.post("/", taskController.createTask);
// router.get("/:id", taskController.getTaskbyId);
// router.put("/:id", taskController.updateTask);
// router.delete("/:id", taskController.deleteTask);

module.exports = router;
