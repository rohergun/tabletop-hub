import {Router} from "express";
import {requireRole} from "../middleware/require-role";
import {getAll, create, get, update, remove} from "./category.controller";


export const categoryRoutes = Router();

categoryRoutes.get("/", getAll);

categoryRoutes.post("/", requireRole("curator"), create);

categoryRoutes.get("/:id", get);

categoryRoutes.patch("/:id", requireRole("curator"), update);

categoryRoutes.delete("/:id", requireRole("curator"), remove);