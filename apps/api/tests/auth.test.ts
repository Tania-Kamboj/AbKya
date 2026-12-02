import { describe, expect, it } from "vitest";
import request from "supertest";
import { adult, app, outbox, post, useTestDatabase } from "./helpers";

useTestDatabase();

const linkToken = (text: string) => text.match(/\/reset-password\/([\w-]+)/)![1]!;

describe("auth", () => {
  it("registers an adult, keeps the session, and logs out", async () => {
    const agent = request.agent(app);
    const res = await post(agent, "/auth/register", adult);
    expect(res.status).toBe(201);
    expect(res.headers["set-cookie"]![0]).toContain("HttpOnly");
    expect(res.body.user).not.toHaveProperty("passwordHash");
    expect((await agent.get("/api/v1/auth/me")).body.user.email).toBe(adult.email);
    await post(agent, "/auth/logout");
    expect((await agent.get("/api/v1/auth/me")).status).toBe(401);
  });

  it("rejects duplicate email, weak password and missing app header", async () => {
    const agent = request.agent(app);
    await post(agent, "/auth/register", adult);
    expect((await post(agent, "/auth/register", adult)).status).toBe(409);
    expect((await post(agent, "/auth/register", { ...adult, email: "b@example.test", password: "password123" })).status).toBe(400);
    expect((await request(app).post("/api/v1/auth/login").send(adult)).status).toBe(403);
  });

  it("gives the same message for unknown email and wrong password", async () => {
    const agent = request.agent(app);
    await post(agent, "/auth/register", adult);
    const wrong = await post(agent, "/auth/login", { email: adult.email, password: "nope-nope-1" });
    const unknown = await post(agent, "/auth/login", { email: "no@example.test", password: "nope-nope-1" });
    expect(wrong.status).toBe(401);
    expect(unknown.body.error.message).toBe(wrong.body.error.message);
  });

  it("resets a password once and ends old sessions", async () => {
    const agent = request.agent(app);
    await post(agent, "/auth/register", adult);
    expect((await post(agent, "/auth/forgot-password", { email: "ghost@example.test" })).status).toBe(200);
    expect(outbox).toHaveLength(0);
    await post(agent, "/auth/forgot-password", { email: adult.email });
    const token = linkToken(outbox[0]!.text);
    const body = { token, password: "new-river-stone-7" };
    expect((await post(request.agent(app), "/auth/reset-password", body)).status).toBe(200);
    expect((await post(request.agent(app), "/auth/reset-password", body)).status).toBe(400);
    expect((await agent.get("/api/v1/auth/me")).status).toBe(401);
    expect((await post(agent, "/auth/login", { email: adult.email, password: body.password })).status).toBe(200);
  });
});
