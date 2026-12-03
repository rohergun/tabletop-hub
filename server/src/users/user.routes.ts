import {Router} from "express";
import {requireAuth} from "../middleware/require-auth";
import {getUserProfile, get, update, deleteUserProfile} from "./user.controller";

export const userRouter = Router();


userRouter.get("/me", requireAuth, getUserProfile);

userRouter.patch("/me", requireAuth, update);

userRouter.delete("/me", requireAuth, deleteUserProfile);

userRouter.get("/:userName", get);

