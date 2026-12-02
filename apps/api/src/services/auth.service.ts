// Layer 3 (Service): the rules of the product. No Express and no direct database queries here.
import * as users from "../repositories/user.repository";
import { HttpError } from "../utils/http-error";
import { DUMMY_HASH, checkPassword, hashPassword } from "../utils/password";
import { newToken, sha256 } from "../utils/token";
import { sendPasswordReset } from "./notification.service";

const RESET_LINK_MS = 30 * 60 * 1000;

export async function register(data: { name: string; email: string; password: string }) {
  if (await users.emailExists(data.email)) {
    throw new HttpError(409, "email_taken", "An account with this email already exists. Try logging in.", {
      email: "This email is already registered",
    });
  }
  return users.create({ name: data.name, email: data.email, passwordHash: await hashPassword(data.password) });
}

export async function login(email: string, password: string) {
  const user = await users.findByEmail(email);
  const ok = await checkPassword(password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !ok) throw new HttpError(401, "bad_credentials", "Email or password is wrong");
  user.lastLoginAt = new Date();
  return users.save(user);
}

/** Returns the logged-in user, or null if the session is no longer valid. */
export async function findSessionUser(userId: string, tokenVersion: number) {
  const user = await users.findById(userId);
  return user && user.tokenVersion === tokenVersion ? user : null;
}

export async function requestPasswordReset(email: string) {
  const user = await users.findByEmail(email);
  if (!user) return;
  const token = newToken();
  user.resetHash = sha256(token);
  user.resetExpires = new Date(Date.now() + RESET_LINK_MS);
  await users.save(user);
  await sendPasswordReset(email, token);
}

export async function resetPassword(token: string, password: string) {
  const user = await users.replacePasswordByResetToken(sha256(token), await hashPassword(password));
  if (!user) throw new HttpError(400, "invalid_token", "This reset link has expired or was already used. Ask for a new one.");
}
