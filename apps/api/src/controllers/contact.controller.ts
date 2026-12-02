import type { Request, Response } from "express";
import { contactSchema } from "@app/shared";
import * as contactService from "../services/contact.service";
import { verifyHuman } from "../services/turnstile.service";
import { parseBody } from "../utils/validate";

export async function create(req: Request, res: Response) {
  const data = parseBody(contactSchema, req);
  await verifyHuman(data.turnstileToken, req.ip);
  await contactService.submit({ name: data.name, email: data.email, subject: data.subject, message: data.message });
  res.status(201).json({ ok: true });
}
