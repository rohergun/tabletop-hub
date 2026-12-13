import {Router} from "express";
import {create, remove, getAllByGame, update, get, getByUser} from "./review.controller";
import {requireAuth} from "../middleware/require-auth";

export const reviewRouter = Router();

reviewRouter.get("/games/:gameId/reviews/me",requireAuth, getByUser);

reviewRouter.get("/games/:gameId/reviews", getAllByGame);

reviewRouter.post("/games/:gameId/reviews", requireAuth, create);

reviewRouter.put("/games/:gameId/reviews", requireAuth, update);

reviewRouter.delete("/games/:gameId/reviews", requireAuth, remove);

reviewRouter.get("/reviews/:id", get);
