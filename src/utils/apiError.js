// ---------------------------------------------------------------------------
// Custom error class for API errors
// ---------------------------------------------------------------------------
// By extending Error, we can throw these with a status code and have our
// error handler middleware catch them and return the right HTTP response.
//
// Usage:
//   throw new ApiError(404, "Task not found");
//   throw new ApiError(400, "Title is required");
// ---------------------------------------------------------------------------

class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.name = "ApiError";
  }
}

module.exports = ApiError;
