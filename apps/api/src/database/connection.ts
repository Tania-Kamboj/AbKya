import mongoose from "mongoose";
import { env } from "../config/env";

// Cached so serverless invocations reuse one connection.
let pending: Promise<typeof mongoose> | null = null;

export function connectDb(uri: string = env.MONGODB_URI) {
  if (!pending) {
    pending = mongoose.connect(uri, { serverSelectionTimeoutMS: 8000, maxPoolSize: 5 }).catch((err) => {
      pending = null;
      throw err;
    });
  }
  return pending;
}

export const isDatabaseUp = () => mongoose.connection.readyState === 1;

export async function disconnectDb() {
  pending = null;
  await mongoose.disconnect();
}
