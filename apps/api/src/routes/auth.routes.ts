import { Router } from "express";
import * as auth from "../controllers/auth.controller";
import { requireAuth } from "../middlewares/auth.middleware";
import { limit } from "../middlewares/rate-limit.middleware";

export const authRouter = Router();

authRouter.post("/register", limit("register", 10, 60), auth.register);
authRouter.post("/login", limit("login-ip", 20, 5), limit("login-email", 10, 15, "email"), auth.login);
authRouter.post("/logout", auth.logout);
authRouter.get("/me", requireAuth, auth.me);
authRouter.post("/forgot-password", limit("forgot-ip", 10, 60), limit("forgot-email", 3, 60, "email"), auth.forgotPassword);
authRouter.post("/reset-password", limit("reset", 10, 60), auth.resetPassword);
