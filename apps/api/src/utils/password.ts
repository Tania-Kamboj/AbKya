import bcrypt from "bcryptjs";
import { env } from "../config/env";

export const hashPassword = (password: string) => bcrypt.hash(password, env.BCRYPT_COST);
export const checkPassword = (password: string, hash: string) => bcrypt.compare(password, hash);

// Compared against when the email does not exist, so both cases take similar time.
export const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", env.BCRYPT_COST);
