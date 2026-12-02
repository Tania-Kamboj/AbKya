import { Router } from "express";
import * as bookmarks from "../controllers/bookmark.controller";
import { requireAuth } from "../middlewares/auth.middleware";

export const bookmarkRouter = Router();
bookmarkRouter.use(requireAuth);

bookmarkRouter.get("/", bookmarks.list);
bookmarkRouter.post("/", bookmarks.add);
bookmarkRouter.delete("/:itemType/:itemSlug", bookmarks.remove);
