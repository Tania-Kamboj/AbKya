import type { Request, Response } from "express";
import { isDatabaseUp } from "../database/connection";

export function check(_req: Request, res: Response) {
  res.json({ ok: true, db: isDatabaseUp() ? "up" : "down" });
}
