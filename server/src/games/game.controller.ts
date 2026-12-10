import {Request, Response} from "express";
import {addGame, updateGame, deleteGame, findGameById, findAllGames} from "./service/game.service";

export async function create(req: Request, res:Response) {
    const game = await addGame(req.body);
    res.status(201).json(game);
}

export async function getAll(_req: Request, res:Response) {
    const games = await findAllGames();
    res.json(games);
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