import {AppDataSource} from "../../db/data-source";
import {ConflictError, NotFoundError} from "../../utils/errors";
import {Game} from "../model/game.entity";
import {validateGame} from "../validator/game.validator";
import {Category} from "../model/category.entity";
import {In} from "typeorm";

const gameRepo = AppDataSource.getRepository(Game);
const categoryRepo = AppDataSource.getRepository(Category);

export async function findGameById(id: number) {
    const game = await gameRepo.findOne({where: {id}, relations: {categories: true}});
    if (!game) {
        throw new NotFoundError(`Game with ${id} not found.`);
    }
    return game;
}

export async function findAllGames(page: number, limit: number, categoryId?: number) {
    const query = gameRepo.createQueryBuilder("game")
        .leftJoinAndSelect("game.categories", "category")
        .orderBy("game.id", "ASC")
        .skip((page - 1) * limit)
        .take(limit)

    if (categoryId !== undefined) {
        query.innerJoin("game.categories", "filter",
            "filter.id = :categoryId", {categoryId});
    }

    const [games, total] = await query.getManyAndCount();

    return {
        data: games,
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
    };
}

export async function addGame(request: unknown) {
    const data = validateGame(request);

    if (await isTitleTaken(data.title)) {
        throw new ConflictError("The title is already taken.");
    }
    const categories = await categoryRepo.findBy({id: In(data.categoryIds)});

    if (categories.length !== data.categoryIds.length) {
        throw new NotFoundError("One or more categories not found.");
    }

    const newGame = {
        title: data.title,
        description: data.description,
        minPlayers: data.minPlayers,
        maxPlayers: data.maxPlayers,
        complexity: data.complexity,
        minAge: data.minAge,
        publishedYear: data.publishedYear,
        publisher: data.publisher,
        categories
    };
    return await gameRepo.save(newGame);
}

export async function updateGame(id: number, request: unknown) {
    const game = await gameRepo.findOne({where: {id}, relations: {categories: true}});
    if (!game) {
        throw new NotFoundError(`Game with ${id} not found.`);
    }

    const data = validateGame(request);
    if (data.title !== game.title && await isTitleTaken(data.title)) {
        throw new ConflictError(`Title ${data.title} is already in use.`);
    }

    const categories = await categoryRepo.findBy({id: In(data.categoryIds)});
    if (categories.length !== data.categoryIds.length) {
        throw new NotFoundError("One or more categories not found.");
    }

    const {categoryIds, ...fields} = data;
    gameRepo.merge(game, fields);
    game.categories = categories;
    return await gameRepo.save(game);
}

export async function deleteGame(id: number) {
    await findGameById(id);
    await gameRepo.delete(id);
}

async function isTitleTaken(title: string) {
    return gameRepo.existsBy({title});
}