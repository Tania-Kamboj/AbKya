import { describe, expect, it } from "vitest";
import request from "supertest";
import mongoose from "mongoose";
import { H, adult, app, degree, outbox, post, useTestDatabase } from "./helpers";

useTestDatabase();

describe("bookmarks and account", () => {
  it("needs login to bookmark", async () => {
    const res = await post(request.agent(app), "/bookmarks", { itemType: "degree", itemSlug: degree() });
    expect(res.status).toBe(401);
  });

  it("saves once, lists, removes and rejects unknown items", async () => {
    const agent = request.agent(app);
    await post(agent, "/auth/register", adult);
    const item = { itemType: "degree", itemSlug: degree() };
    await post(agent, "/bookmarks", item);
    await post(agent, "/bookmarks", item);
    expect((await agent.get("/api/v1/bookmarks")).body.bookmarks).toHaveLength(1);
    expect((await post(agent, "/bookmarks", { itemType: "degree", itemSlug: "does-not-exist" })).status).toBe(404);
    await agent.delete(`/api/v1/bookmarks/degree/${item.itemSlug}`).set(H);
    expect((await agent.get("/api/v1/bookmarks")).body.bookmarks).toHaveLength(0);
  });

  it("keeps one student's wishlist away from another", async () => {
    const a = request.agent(app);
    const b = request.agent(app);
    await post(a, "/auth/register", adult);
    await post(b, "/auth/register", { ...adult, email: "b@example.test" });
    await post(a, "/bookmarks", { itemType: "degree", itemSlug: degree() });
    expect((await b.get("/api/v1/bookmarks")).body.bookmarks).toHaveLength(0);
  });

  it("updates profile, ignores unknown fields, sends feedback and deletes the account", async () => {
    const agent = request.agent(app);
    await post(agent, "/auth/register", adult);
    const patched = await agent.patch("/api/v1/users/me").set(H).send({ city: "Gaya", tokenVersion: 99, email: "x@y.test" });
    expect(patched.body.user.city).toBe("Gaya");
    expect(patched.body.user.email).toBe(adult.email);
    await post(agent, "/feedback", { category: "idea", message: "Please add more diploma courses." });
    expect(outbox[0]).toMatchObject({ to: "owner@example.test", replyTo: adult.email });
    expect(outbox[0]!.text).toContain("Please add more diploma courses.");
    expect((await agent.get("/api/v1/feedback/mine")).body.feedback).toHaveLength(1);
    expect((await agent.delete("/api/v1/users/me").set(H).send({ password: "wrong" })).status).toBe(400);
    expect((await agent.delete("/api/v1/users/me").set(H).send({ password: adult.password })).status).toBe(200);
    expect(await mongoose.models.Feedback!.countDocuments()).toBe(0);
    expect((await post(agent, "/auth/login", adult)).status).toBe(401);
  });

  it("accepts a contact message and rejects the spam trap", async () => {
    const body = { name: "Ravi", email: "ravi@example.test", subject: "Question", message: "How is the data checked?" };
    expect((await post(request.agent(app), "/contact", body)).status).toBe(201);
    expect(outbox[0]).toMatchObject({ to: "owner@example.test", replyTo: body.email });
    expect((await post(request.agent(app), "/contact", { ...body, website: "spam.example" })).status).toBe(400);
  });
});
