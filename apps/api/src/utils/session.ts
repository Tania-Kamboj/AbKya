// The login cookie.
import jwt from "jsonwebtoken";
import type { CookieOptions, Response } from "express";
import { env, isProd } from "../config/env";

const MONTH = 30 * 24 * 60 * 60;
const cookie: CookieOptions = { httpOnly: true, secure: isProd, sameSite: "lax", path: "/" };

export function setSession(res: Response, userId: string, tokenVersion: number) {
  const token = jwt.sign({ sub: userId, tv: tokenVersion }, env.JWT_SECRET, { expiresIn: MONTH, algorithm: "HS256" });
  res.cookie(env.COOKIE_NAME, token, { ...cookie, maxAge: MONTH * 1000 });
}

export const clearSession = (res: Response) => res.clearCookie(env.COOKIE_NAME, cookie);

export function readSession(token: string): { sub: string; tv: number } | null {
  try {
    return jwt.verify(token, env.JWT_SECRET, { algorithms: ["HS256"] }) as unknown as { sub: string; tv: number };
  } catch {
    return null;
  }
}
