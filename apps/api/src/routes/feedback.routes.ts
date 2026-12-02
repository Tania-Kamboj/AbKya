import { Router } from "express";
import * as feedback from "../controllers/feedback.controller";
import { requireAuth } from "../middlewares/auth.middleware";
import { limit } from "../middlewares/rate-limit.middleware";

export const feedbackRouter = Router();
feedbackRouter.use(requireAuth);

feedbackRouter.post("/", limit("feedback", 10, 60), feedback.create);
feedbackRouter.get("/mine", feedback.listMine);
