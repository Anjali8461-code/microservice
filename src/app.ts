import express from "express";
import pinoHttp from "pino-http";
import { logger } from "./config/logger";
import { routes } from "./routes";
import { notFoundHandler } from "./middlewares/notFound";
import { errorHandler } from "./middlewares/errorHandler";

export function createApp() {
  const app = express();

  // Request logging — every request gets a child logger on req.log
  app.use(pinoHttp({ logger }));

  // Body parsing
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true }));

  // All application routes live under this one mount point
  app.use(routes);

  // Anything that fell through is a 404, then the central error handler
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
