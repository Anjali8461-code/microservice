import { Router } from "express";
import { healthRouter } from "./health.routes";
import { getRoot } from "../controllers/root.controller";

export const routes = Router();

routes.get("/", getRoot);
routes.use("/health", healthRouter);
