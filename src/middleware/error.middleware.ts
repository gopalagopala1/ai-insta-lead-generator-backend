import { ErrorRequestHandler, RequestHandler } from "express";
import { errorResponse } from "../utils/response";

export const notFoundMiddleware: RequestHandler = (req, res) => {
  return errorResponse({
    res,
    message: `Route ${req.originalUrl} not found`,
    statusCode: 404
  });
};

export const errorMiddleware: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return errorResponse({
      res,
      message: "Invalid JSON payload",
      statusCode: 400
    });
  }

  return errorResponse({
    res,
    message: err instanceof Error ? err.message : "Internal server error",
    statusCode: 500
  });
};
