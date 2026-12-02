// Layer 1 (HTTP): every API address is registered here.
import { Router } from "express";
import { requireAppHeader } from "../middlewares/security.middleware";
import { authRouter } from "./auth.routes";
import { bookmarkRouter } from "./bookmark.routes";
import { contactRouter } from "./contact.routes";
import { feedbackRouter } from "./feedback.routes";
import { healthRouter } from "./health.routes";
import { userRouter } from "./user.routes";

export const apiRouter = Router();

apiRouter.use("/health", healthRouter);
apiRouter.use(requireAppHeader); // everything below must come from our own website
apiRouter.use("/auth", authRouter);
apiRouter.use("/users", userRouter);
apiRouter.use("/bookmarks", bookmarkRouter);
apiRouter.use("/feedback", feedbackRouter);
apiRouter.use("/contact", contactRouter);
