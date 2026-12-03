import {Router} from "express";
import {login, logout, register} from "./auth.controller";
import {requireAuth} from "../middleware/require-auth";

export const authRouter = Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", requireAuth, logout);
