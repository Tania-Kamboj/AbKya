import type { ProfileUpdate } from "../repositories/user.repository";
import * as bookmarks from "../repositories/bookmark.repository";
import * as feedback from "../repositories/feedback.repository";
import * as users from "../repositories/user.repository";
import type { UserDoc } from "../models";
import { HttpError } from "../utils/http-error";
import { toPublicUser } from "../utils/mappers";
import { checkPassword, hashPassword } from "../utils/password";

export function updateProfile(user: UserDoc, changes: ProfileUpdate) {
  user.set(changes);
  return users.save(user);
}

export async function changePassword(user: UserDoc, currentPassword: string, newPassword: string) {
  if (!(await checkPassword(currentPassword, user.passwordHash))) {
    throw new HttpError(400, "bad_password", "Your current password is wrong", { currentPassword: "Your current password is wrong" });
  }
  user.passwordHash = await hashPassword(newPassword);
  user.tokenVersion += 1;
  return users.save(user);
}

export function endAllSessions(user: UserDoc) {
  user.tokenVersion += 1;
  return users.save(user);
}

export async function exportData(user: UserDoc) {
  const [savedItems, messages] = await Promise.all([bookmarks.exportByUser(user.id), feedback.exportByUser(user.id)]);
  return { exportedAt: new Date().toISOString(), profile: toPublicUser(user), bookmarks: savedItems, feedback: messages };
}

export async function deleteAccount(user: UserDoc, password: string) {
  if (!(await checkPassword(password, user.passwordHash))) {
    throw new HttpError(400, "bad_password", "Password is wrong", { password: "Password is wrong" });
  }
  await Promise.all([bookmarks.deleteByUser(user.id), feedback.deleteByUser(user.id)]);
  await users.remove(user);
}
