import {Router} from "express";
import {requireAuth} from "../middleware/require-auth";
import {getUserProfile, get, update, deleteUserProfile, getAll, changeRole} from "./user.controller";
import {requireRole} from "../middleware/require-role";

export const userRouter = Router();

userRouter.get("/", requireRole("admin"), getAll);

userRouter.patch("/:id/role", requireRole("admin"), changeRole);

userRouter.get("/me", requireAuth, getUserProfile);

userRouter.patch("/me", requireAuth, update);

userRouter.delete("/me", requireAuth, deleteUserProfile);

userRouter.get("/:userName", get);

