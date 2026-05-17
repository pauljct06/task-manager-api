const express = require("express");
const errorHandler = require("./middleware/errorHandler");
const taskRoutes = require("./routes/tasks")

const app = express();

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------
// express.json() parses incoming JSON request bodies and makes the data
// available on req.body. Without this, req.body would be undefined.
app.use(express.json())

// Health check endpoint - useful for monitoring and deployment checks
app.get("/health", (req, res) => {
  res.json({ 
    status: "ok", 
    timestamp: new Date().toISOString(), 
  });
});

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------
// We mount all task-related routes under /api/tasks.
// This keeps the URL structure clean and versioned.
app.use("/api/tasks", taskRoutes)

// ---------------------------------------------------------------------------
// Error handling
// ---------------------------------------------------------------------------
// This must come AFTER all routes. Express knows this is an error handler
// because it has 4 parameters (err, req, res, next).
app.use(errorHandler);

module.exports = app;
