import {AppDataSource} from "../db/data-source";
import {NotFoundError} from "../utils/errors";

const gameRepo = AppDataSource.getRepository("games");


async function findGameById(id: number) {
    const game = await gameRepo.findOneBy({id});
    if (!game) {
        throw new NotFoundError(`Game with ${id} not found.`);
    }
    return game;
}

async function findAll() {
    return await gameRepo.find({
        order: {
            id: "desc"
        }
    });
}

async function create() {

}