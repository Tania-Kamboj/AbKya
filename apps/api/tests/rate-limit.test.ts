import { describe, expect, it } from "vitest";
import request from "supertest";
import { app, post, useTestDatabase } from "./helpers";

useTestDatabase();

describe("rate limit", () => {
  it("blocks repeated login attempts for one email", async () => {
    process.env.TEST_RATE_LIMIT = "1";
    const agent = request.agent(app);
    let last = 0;
    for (let i = 0; i < 11; i++) last = (await post(agent, "/auth/login", { email: "x@example.test", password: "whatever-1" })).status;
    delete process.env.TEST_RATE_LIMIT;
    expect(last).toBe(429);
  });
});
