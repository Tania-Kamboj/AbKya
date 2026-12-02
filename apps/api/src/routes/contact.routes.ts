import { Router } from "express";
import * as contact from "../controllers/contact.controller";
import { limit } from "../middlewares/rate-limit.middleware";

export const contactRouter = Router();

contactRouter.post("/", limit("contact", 5, 60), contact.create);
