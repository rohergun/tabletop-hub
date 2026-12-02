import {Router} from "express";
import {requireRole} from "../middleware/require-role";
import {getAll, get, update, remove} from "./category.controller";


export const categoryRoutes = Router();

categoryRoutes.get("/", getAll);

categoryRoutes.get("/:id", get);

categoryRoutes.patch("/:id", requireRole("curator"), update);

categoryRoutes.delete("/:id", requireRole("curator"), remove);