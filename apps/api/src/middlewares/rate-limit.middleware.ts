import { ipKeyGenerator, rateLimit, type Store } from "express-rate-limit";
import { isTest } from "../config/env";
import * as hits from "../repositories/rate-limit.repository";

/** Rate-limit counters kept in MongoDB, because serverless instances do not share memory. */
function mongoStore(prefix: string): Store {
  let windowMs = 60_000;
  return {
    init(options) {
      windowMs = options.windowMs;
    },
    increment: (key) => hits.increment(`${prefix}:${key}`, windowMs),
    async decrement(key) {
      await hits.decrement(`${prefix}:${key}`);
    },
    async resetKey(key) {
      await hits.reset(`${prefix}:${key}`);
    },
  };
}

export function limit(name: string, max: number, windowMinutes: number, by: "ip" | "email" = "ip") {
  return rateLimit({
    windowMs: windowMinutes * 60_000,
    limit: max,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    store: mongoStore(name),
    skip: () => isTest && !process.env.TEST_RATE_LIMIT,
    keyGenerator: (req) => {
      if (by === "email" && typeof req.body?.email === "string") return req.body.email.trim().toLowerCase().slice(0, 200);
      return ipKeyGenerator(req.ip ?? "unknown");
    },
    handler: (_req, res) => {
      res.status(429).json({ error: { code: "too_many_requests", message: "Too many tries. Please wait a while and try again." } });
    },
  });
}
