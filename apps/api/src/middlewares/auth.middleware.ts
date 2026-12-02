import type { RequestHandler } from "express";
import { env } from "../config/env";
import type { UserDoc } from "../models";
import { findSessionUser } from "../services/auth.service";
import { HttpError } from "../utils/http-error";
import { clearSession, readSession } from "../utils/session";

declare global {
  namespace Express {
    interface Request {
      user?: UserDoc;
    }
  }
}

export const requireAuth: RequestHandler = async (req, res, next) => {
  const token = req.cookies?.[env.COOKIE_NAME];
  const session = typeof token === "string" ? readSession(token) : null;
  const user = session ? await findSessionUser(session.sub, session.tv) : null;
  if (!user) {
    if (token) clearSession(res);
    throw new HttpError(401, "unauthorized", "Please log in to continue");
  }
  req.user = user;
  next();
};
