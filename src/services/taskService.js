// ---------------------------------------------------------------------------
// Task service
// ---------------------------------------------------------------------------
// This file contains all the business logic for task operations.
// It is completely agnostic about HTTP -- it does not know about requests,
// responses, or status codes. It just receives data, does its job, and
// returns results or throws errors.
//
// Why does this matter?
//   - The controller handles HTTP concerns (parsing req, setting status codes)
//   - The service handles business logic (finding tasks, validating, applying rules)
//   - This means the same service can be called from a controller, a CLI tool,
//     a cron job, a queue worker, or anything else -- it does not care.
//   - When we swap in PostgreSQL in Session 2, we only change this file.
//     The controller and routes do not change at all.
//
// Think of it this way:
//   Route   -> "What URL and HTTP method?"
//   Controller -> "What does the HTTP request look like, and what status code do I send?"
//   Service -> "What is the actual business logic?"
// ---------------------------------------------------------------------------

const { v4: uuidv4 } = require("uuid");
const ApiError = require("../utils/apiError");

// ---------------------------------------------------------------------------
// In-memory data store (replaced by PostgreSQL in Session 2)
// ---------------------------------------------------------------------------
let tasks = [
  {
    id: "1",
    title: "Set up project structure",
    description: "Initialize the Node.js project with Express",
    status: "done",
    priority: "high",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Build REST endpoints",
    description: "Create CRUD endpoints for tasks",
    status: "in-progress",
    priority: "high",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Add PostgreSQL",
    description: "Connect the API to a real database",
    status: "todo",
    priority: "medium",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// valid values for status and priority field
const VALID_STATUSES = ["todo", "in-progress", "done"];
const VALID_PRIORITIES = ["low", "medium", "high"];

// ---------------------------------------------------------------------------
// Validation helper (private to this module)
// ---------------------------------------------------------------------------
const validateStatus = (status) => {
  if (status && !VALID_STATUSES.includes(status)) {
    throw new ApiError(
      400,
      `Invalid status. Must be one of: ${VALID_STATUSES.join(", ")}`
    );
  }
};

const validePriority = (priority) => {
  if (priority && !VALID_PRIORITIES.includes(priority)) {
    throw new ApiError(
      400,
      `Invalid priority. Must be one of: ${VALID_PRIORITIES.join(", ")}`
    );
  }
};

// ---------------------------------------------------------------------------
// Get all tasks, with optional filters
// ---------------------------------------------------------------------------
// Accepts a filters object like { status: "todo", priority: "high" }
// Returns an array of matching tasks.
// ---------------------------------------------------------------------------
const getAllTasks = (filters = {}) => {
  let result = [...tasks];

  if (filters.status) {
    validateStatus(filters.status);
    result = result.filter((task) => task.status === filters.status);
  }

  if (filters.priority) {
    validePriority(filters.priority);
    result = result.filter((task) => task.priority === filters.priority);
  }

  return result
}

module.exports = {
  getAllTasks,
}
