import HTTPError from "./HTTPError.js";

export default function errorhandler(err, req, res, next) {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  const isHttpError = err instanceof HTTPError;
  const statusCode = isHttpError ? err.statusCode : err.status === 400 ? 400 : 500;
  const error = {
    400: "Bad Request",
    404: "Not Found",
    409: "Conflict",
    500: "Internal Server Error",
  }[statusCode] || "Request Error";

  res.status(statusCode).json({
    message: isHttpError
      ? err.message
      : statusCode === 400
        ? "Invalid request body"
        : "Something went wrong",
    error,
    statusCode,
  });
}