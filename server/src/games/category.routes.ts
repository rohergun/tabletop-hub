import {Router} from "express";
import {requireRole} from "../middleware/require-role";
import {getAll, create, get, update, remove} from "./category.controller";


export const categoryRouter = Router();

categoryRouter.get("/", getAll);

categoryRouter.post("/", requireRole("curator"), create);

categoryRouter.get("/:id", get);

categoryRouter.patch("/:id", requireRole("curator"), update);

categoryRouter.delete("/:id", requireRole("curator"), remove);