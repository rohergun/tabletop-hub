import {create, get, getAll, remove, update} from "./games.controller"
import {requireRole} from "../middleware/require-role";
import {requireAuth} from "../middleware/require-auth";
import {Router} from "express";

export const gameRouter = Router();

gameRouter.get("/", getAll);

gameRouter.get("/:id", get);

gameRouter.post("/", requireRole("curator"), create);

gameRouter.put("/:id",requireRole("curator"), update);

gameRouter.delete("/:id", requireRole("curator"), remove);