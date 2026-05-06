import { ErrorRequestHandler } from "express";
import { env } from "../config/env";

export const errorMiddleware: ErrorRequestHandler = (err, req, res, _next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    stack: env.NODE_ENV === "development" ? err.stack : undefined,
    path: req.originalUrl
  });
};