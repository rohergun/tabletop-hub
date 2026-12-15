import {Request, Response} from "express";
import {addGame, updateGame, deleteGame, findGameById, findAllGames} from "./service/game.service";
import {validatePagination} from "./validator/pagination.validator";
import {HttpError} from "../utils/http-error";

export async function create(req: Request, res:Response) {
    const game = await addGame(req.body);
    res.status(201).json(game);
}

export async function getAll(req: Request, res:Response) {
    const {page, limit} = validatePagination(req.query);
    const categoryId = req.query.category !== undefined ? Number(req.query.category) : undefined;

    if (categoryId !== undefined && (!Number.isInteger(categoryId) || categoryId < 1)) {
        throw new HttpError(400, "Category must be a whole positive number.");
    }
    const result = await findAllGames(page, limit, categoryId);

    res.json(result);
}

export async function get(req: Request, res:Response) {
    const game = await findGameById(Number(req.params.id));
    res.json(game);
}

export async function update(req: Request<{id: string}>, res:Response) {
    const game = await updateGame(Number(req.params.id), req.body);
    res.json(game);
}

export async function remove(req: Request, res:Response) {
    await deleteGame(Number((req.params.id)));
    return res.status(204).end();
}