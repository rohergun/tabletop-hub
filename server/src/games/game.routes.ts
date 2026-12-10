import {create, get, getAll, remove, update} from "./game.controller"
import {requireRole} from "../middleware/require-role";
import {Router} from "express";

export const gameRouter = Router();

gameRouter.get("/", getAll);

gameRouter.get("/:id", get);

gameRouter.post("/", requireRole("curator"), create);

gameRouter.put("/:id",requireRole("curator"), update);

gameRouter.delete("/:id", requireRole("curator"), remove);