const errorHandler = (err, req, res, next) => {
  // Log the full stack in development; keep production logs clean
  if (process.env.NODE_ENV !== "production") {
    console.error("🔴 Error:", err.stack || err.message);
  } else {
    console.error("🔴 Error:", err.message);
  }

  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || "Internal Server Error";

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(", ");
  }

  if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid value for field "${err.path}": ${err.value}`;
  }
  if (err.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0] || "field";
    message = `Duplicate value for "${field}". Please use a different value.`;
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== "production" && { error: err.stack }),
  });
};

module.exports = errorHandler;