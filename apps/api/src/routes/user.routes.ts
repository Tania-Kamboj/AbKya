import { Router } from "express";
import * as users from "../controllers/user.controller";
import { requireAuth } from "../middlewares/auth.middleware";
import { limit } from "../middlewares/rate-limit.middleware";

export const userRouter = Router();
userRouter.use(requireAuth);

userRouter.patch("/me", users.updateProfile);
userRouter.patch("/me/password", limit("password", 10, 60), users.changePassword);
userRouter.post("/me/logout-all", users.logoutAll);
userRouter.get("/me/export", users.exportData);
userRouter.delete("/me", limit("delete", 10, 60), users.deleteAccount);
