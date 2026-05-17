// ---------------------------------------------------------------------------
// Task controller
// ---------------------------------------------------------------------------
// The controller is the HTTP layer. Its only job is:
//   1. Parse the incoming request (params, query, body)
//   2. Call the service with the right data
//   3. Send the response with the right status code
//
// Notice there is ZERO business logic here. No validation, no filtering,
// no data manipulation. That all lives in the service.
//
// Why?
//   - The controller knows about HTTP (req, res, status codes)
//   - The service knows about business rules (validation, data operations)
//   - If you need to call the same logic from a CLI or a cron job,
//     you import the service directly -- no HTTP involved.
//   - Each layer has one reason to change: controller changes if the API
//     contract changes, service changes if the business rules change.
// -----------------------------------------------------------------------

const taskService = require("../services/taskService");

// ---------------------------------------------------------------------------
// GET /api/tasks
// ---------------------------------------------------------------------------
const getAllTasks = (req, res) => {
  const filters = {
    status: req.query.status,
    priority: req.query.priority
  };

  const tasks = taskService.getAllTasks(filters);

  res.json({
    count: tasks.length,
    tasks,
  });
};

module.exports = {
  getAllTasks,
}
