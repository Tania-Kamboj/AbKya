// Layer 4 (Repository): the only place that reads or writes this data in MongoDB.
import type { profileSchema } from "@app/shared";
import type { z } from "zod";
import { User, type UserDoc } from "../models";

export type ProfileUpdate = z.infer<typeof profileSchema>;

export const emailExists = async (email: string) => !!(await User.exists({ email }));
export const findByEmail = async (email: string) => (await User.findOne({ email })) as UserDoc | null;
export const findById = async (id: string) => (await User.findById(id)) as UserDoc | null;
export const create = async (data: { name: string; email: string; passwordHash: string }) => (await User.create(data)) as UserDoc;
export const save = async (user: UserDoc) => (await user.save()) as UserDoc;
export const remove = (user: UserDoc) => user.deleteOne();

/** Swaps the password only if the reset token is valid; also ends old sessions. */
export const replacePasswordByResetToken = (resetHash: string, passwordHash: string) =>
  User.findOneAndUpdate(
    { resetHash, resetExpires: { $gt: new Date() } },
    { $set: { passwordHash }, $unset: { resetHash: 1, resetExpires: 1 }, $inc: { tokenVersion: 1 } },
  );
