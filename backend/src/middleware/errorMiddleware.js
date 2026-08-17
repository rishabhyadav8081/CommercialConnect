export function notFoundHandler(req, res) {
  res
    .status(404)
    .json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, _req, res, _next) {
  console.error(error);
  const databaseUnavailable =
    error?.name?.startsWith?.("Mongo") ||
    /buffering timed out|server selection|mongoose/i.test(error?.message || "");
  res
    .status(databaseUnavailable ? 503 : error.status || 500)
    .json({
      message: databaseUnavailable
        ? "The database is temporarily unavailable. Please try again shortly."
        : error.message || "Server error",
    });
}
