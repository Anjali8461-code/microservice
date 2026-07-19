import { env } from "../config/env";

export type HealthStatus = {
  status: "ok";
  service: string;
  environment: string;
  uptimeSeconds: number;
  timestamp: string;
};

/**
 * Services own business logic and talk to the outside world (DB, external APIs).
 * They know nothing about Express — no req, no res.
 */
export async function checkHealth(): Promise<HealthStatus> {
  return {
    status: "ok",
    service: "credit-microservice",
    environment: env.NODE_ENV,
    uptimeSeconds: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  };
}
