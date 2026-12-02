import type { RequestHandler } from "express";
import { HttpError } from "../utils/http-error";

/** Blocks cross-site form posts: browsers cannot add this header cross-origin without a CORS preflight. */
export const requireAppHeader: RequestHandler = (req, _res, next) => {
  if (!["GET", "HEAD", "OPTIONS"].includes(req.method) && req.get("x-requested-with") !== "abkyakarun") {
    throw new HttpError(403, "forbidden", "Request not allowed");
  }
  next();
};
