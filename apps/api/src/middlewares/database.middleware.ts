import type { RequestHandler } from "express";
import { connectDb } from "../database/connection";
import { HttpError } from "../utils/http-error";

export const databaseReady: RequestHandler = async (_req, _res, next) => {
  try {
    await connectDb();
    next();
  } catch (err) {
    console.error(err);
    next(new HttpError(503, "db_unavailable", "The service is busy. Please try again in a minute."));
  }
};
