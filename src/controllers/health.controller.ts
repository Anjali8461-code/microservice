import type { Request, Response, NextFunction } from "express";
import { checkHealth } from "../services/health.service";

/**
 * Controllers own HTTP: read the request, call a service, shape the response.
 * They contain no business logic themselves.
 */
export async function getHealth(_req: Request, res: Response, next: NextFunction) {
  try {
    const result = await checkHealth();
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}
