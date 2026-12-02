import type { Request, Response } from "express";
import { ITEM_TYPES, bookmarkSchema } from "@app/shared";
import * as bookmarkService from "../services/bookmark.service";
import { HttpError } from "../utils/http-error";
import { parseBody } from "../utils/validate";

export async function list(req: Request, res: Response) {
  const type = ITEM_TYPES.find((t) => t === req.query.type);
  res.json({ bookmarks: await bookmarkService.list(req.user!.id, type) });
}

export async function add(req: Request, res: Response) {
  const { itemType, itemSlug } = parseBody(bookmarkSchema, req);
  await bookmarkService.add(req.user!.id, itemType, itemSlug);
  res.status(201).json({ ok: true });
}

export async function remove(req: Request, res: Response) {
  const data = bookmarkSchema.safeParse(req.params);
  if (!data.success) throw new HttpError(400, "invalid_input", "Unknown item");
  await bookmarkService.remove(req.user!.id, data.data.itemType, data.data.itemSlug);
  res.json({ ok: true });
}
