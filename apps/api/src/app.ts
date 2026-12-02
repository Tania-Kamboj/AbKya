import express from "express";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import { databaseReady } from "./middlewares/database.middleware";
import { errorHandler, notFound } from "./middlewares/error.middleware";
import { apiRouter } from "./routes";

export function createApp() {
  const app = express();
  app.set("trust proxy", 1);
  app.disable("x-powered-by");
  app.use(helmet());
  app.use(express.json({ limit: "20kb" }));
  app.use(cookieParser());
  app.use("/api", (_req, res, next) => {
    res.setHeader("Cache-Control", "no-store");
    next();
  });
  app.use("/api", databaseReady);
  app.use("/api/v1", apiRouter);
  app.use("/api", notFound);
  app.use(errorHandler);
  return app;
}
