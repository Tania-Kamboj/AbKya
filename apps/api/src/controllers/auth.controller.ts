// Layer 2 (Controller): reads the request, calls a service, sends the response.
import type { Request, Response } from "express";
import { forgotSchema, loginSchema, registerSchema, resetSchema } from "@app/shared";
import * as authService from "../services/auth.service";
import { verifyHuman } from "../services/turnstile.service";
import { clearSession, setSession } from "../utils/session";
import { toPublicUser } from "../utils/mappers";
import { parseBody } from "../utils/validate";

export async function register(req: Request, res: Response) {
  const data = parseBody(registerSchema, req);
  await verifyHuman(data.turnstileToken, req.ip);
  const user = await authService.register(data);
  setSession(res, user.id, user.tokenVersion);
  res.status(201).json({ user: toPublicUser(user) });
}

export async function login(req: Request, res: Response) {
  const { email, password } = parseBody(loginSchema, req);
  const user = await authService.login(email, password);
  setSession(res, user.id, user.tokenVersion);
  res.json({ user: toPublicUser(user) });
}

export function logout(_req: Request, res: Response) {
  clearSession(res);
  res.json({ ok: true });
}

export function me(req: Request, res: Response) {
  res.json({ user: toPublicUser(req.user!) });
}

export async function forgotPassword(req: Request, res: Response) {
  const { email } = parseBody(forgotSchema, req);
  await authService.requestPasswordReset(email);
  // Same answer either way, so nobody can find out who has an account.
  res.json({ ok: true });
}

export async function resetPassword(req: Request, res: Response) {
  const { token, password } = parseBody(resetSchema, req);
  await authService.resetPassword(token, password);
  clearSession(res);
  res.json({ ok: true });
}
