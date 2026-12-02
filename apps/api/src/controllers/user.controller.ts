import type { Request, Response } from "express";
import { changePasswordSchema, deleteAccountSchema, profileSchema } from "@app/shared";
import * as userService from "../services/user.service";
import { clearSession, setSession } from "../utils/session";
import { toPublicUser } from "../utils/mappers";
import { parseBody } from "../utils/validate";

export async function updateProfile(req: Request, res: Response) {
  const user = await userService.updateProfile(req.user!, parseBody(profileSchema, req));
  res.json({ user: toPublicUser(user) });
}

export async function changePassword(req: Request, res: Response) {
  const { currentPassword, newPassword } = parseBody(changePasswordSchema, req);
  const user = await userService.changePassword(req.user!, currentPassword, newPassword);
  setSession(res, user.id, user.tokenVersion); // keep this device logged in
  res.json({ ok: true });
}

export async function logoutAll(req: Request, res: Response) {
  await userService.endAllSessions(req.user!);
  clearSession(res);
  res.json({ ok: true });
}

export async function exportData(req: Request, res: Response) {
  res.attachment("my-data.json").json(await userService.exportData(req.user!));
}

export async function deleteAccount(req: Request, res: Response) {
  const { password } = parseBody(deleteAccountSchema, req);
  await userService.deleteAccount(req.user!, password);
  clearSession(res);
  res.json({ ok: true });
}
