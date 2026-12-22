export const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
};

export const errorHandler = (error, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  if (error.name === "ValidationError" || error.name === "CastError") {
    statusCode = 400;
  }

  if (error.name === "SyntaxError" && error.status === 400) {
    statusCode = 400;
  }

  if (error.code === 11000) {
    statusCode = 409;
  }

  console.error(error);

  res.status(statusCode).json({
    message:
      statusCode === 500
        ? "An internal server error occurred."
        : error.message,
  });
};