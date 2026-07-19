import type { Request, Response, NextFunction } from "express";
import { logger } from "../config/logger";
import { env } from "../config/env";

export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly code = "AppError",
  ) {
    super(message);
    this.name = "AppError";
  }
}

/**
 * Express identifies an error handler by its four-argument signature,
 * so `_next` must stay even though it is unused.
 */
export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof AppError) {
    logger.warn({ err, statusCode: err.statusCode }, "Handled application error");
    res.status(err.statusCode).json({ error: err.code, message: err.message });
    return;
  }

  logger.error({ err }, "Unhandled error");
  res.status(500).json({
    error: "InternalServerError",
    message:
      env.NODE_ENV === "production"
        ? "Something went wrong"
        : err instanceof Error
          ? err.message
          : String(err),
  });
}
