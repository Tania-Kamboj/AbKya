import type { NextFunction, Request, RequestHandler, Response } from "express";
import { HttpError } from "../utils/http-error";

export const notFound: RequestHandler = () => {
  throw new HttpError(404, "not_found", "Not found");
};

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: { code: err.code, message: err.message, fields: err.fields } });
    return;
  }
  const status = (err as { status?: number })?.status;
  if (status && status < 500) {
    res.status(status).json({ error: { code: "bad_request", message: "The request could not be read" } });
    return;
  }
  console.error(err);
  res.status(500).json({ error: { code: "server_error", message: "Something went wrong on our side. Please try again." } });
}
