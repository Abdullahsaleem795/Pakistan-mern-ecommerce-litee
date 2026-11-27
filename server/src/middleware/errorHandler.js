export function errorHandler(err, _req, res, _next) {
  console.error(err);
  if (err.name === "ValidationError") {
    return res.status(400).json({ message: "Validation failed", errors: err.errors });
  }
  res.status(err.status || 500).json({ message: err.message || "Server error" });
}
export function notFound(_req, res) {
  res.status(404).json({ message: "Route not found" });
}
