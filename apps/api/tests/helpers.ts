// Shared setup for API tests. Uses a separate local database that is erased on every run.
import { afterAll, beforeAll, beforeEach } from "vitest";
import request from "supertest";
import mongoose from "mongoose";

process.env.NODE_ENV = "test";
process.env.BCRYPT_COST = "4";
process.env.CONTACT_INBOX = "owner@example.test";
process.env.MONGODB_URI = process.env.MONGODB_TEST_URI ?? "mongodb://127.0.0.1:27017/abkyakarun_test";

const { createApp } = await import("../src/app");
const { connectDb, disconnectDb } = await import("../src/database/connection");
export const { outbox } = await import("../src/services/mail.service");
export const { SLUGS } = await import("@app/shared/slugs");

export const app = createApp();
export const H = { "X-Requested-With": "abkyakarun" };
export const adult = { name: "Asha Kumari", email: "asha@example.test", password: "river-stone-42", acceptTerms: true };
export const degree = () => SLUGS.degree[0]!;
export const post = (agent: ReturnType<typeof request.agent>, path: string, body: object = {}) => agent.post(`/api/v1${path}`).set(H).send(body);

export function useTestDatabase() {
  beforeAll(async () => {
    await connectDb();
    await mongoose.connection.db!.dropDatabase();
    await Promise.all(Object.values(mongoose.models).map((m) => m.syncIndexes()));
  });
  beforeEach(async () => {
    outbox.length = 0;
    await Promise.all(Object.values(mongoose.models).map((m) => m.deleteMany({})));
  });
  afterAll(async () => {
    await mongoose.connection.db!.dropDatabase();
    await disconnectDb();
  });
}
