import type { Request, Response } from "express";

export function getRoot(_req: Request, res: Response) {
  res.status(200).json({
    service: "credit-microservice",
    version: "1.0.0",
    endpoints: { health: "/health" },
  });
}
