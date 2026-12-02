import type { Request, Response } from "express";
import { feedbackSchema } from "@app/shared";
import * as feedbackService from "../services/feedback.service";
import { parseBody } from "../utils/validate";

export async function create(req: Request, res: Response) {
  await feedbackService.submit(req.user!, parseBody(feedbackSchema, req));
  res.status(201).json({ ok: true });
}

export async function listMine(req: Request, res: Response) {
  res.json({ feedback: await feedbackService.listMine(req.user!.id) });
}
