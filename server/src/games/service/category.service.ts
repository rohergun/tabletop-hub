import {validateCategory} from "../validator/category.validator";
import {AppDataSource} from "../../db/data-source";
import {ConflictError, NotFoundError} from "../../utils/errors";
import {Category} from "../model/category.entity";
import {Game} from "../model/game.entity";

const categoryRepo = AppDataSource.getRepository(Category);
const gameRepo = AppDataSource.getRepository(Game);

export async function findAllCategories() {
    return await categoryRepo.find({order: {id: "desc"}});
}

export async function createCategory(body: {title?: unknown}) {
    const input = validateCategory(body.title);

    if (await isTitleTaken(input)) {
        throw new ConflictError(`Title name ${input} is already in use.`);
    }
    const category = {title: input};
    return await categoryRepo.save(category);
}

export async function findCategoryById(id: number) {
    const category = await categoryRepo.findOneBy({id});
    if (!category) {
        throw new NotFoundError(`Category with ${id} not found.`);
    }

    return category;
}

export async function updateCategory(id: number, request: {title?: unknown}) {
    const category = await findCategoryById(id);

    const input = validateCategory(request.title);
    if (input !== category.title && await isTitleTaken(input)) {
        throw new ConflictError(`Title name ${input} is already in use.`);
    }

    category.title = input;
    return await categoryRepo.save(category);
}

export async function deleteCategory(id: number) {
    await findCategoryById(id);

    const inUse = await gameRepo.exists(
        {
            where: {
                categories: {id}
            }
        }
    );
    if (inUse) {
        throw new ConflictError(`Category with ${id} still in use by games.`);
    }

    await AppDataSource.createQueryBuilder()
        .delete().from("game_categories")
        .where("category_id = :id", {id})
        .execute();

    await categoryRepo.delete(id);
}

async function isTitleTaken(title: string) {
    return categoryRepo.existsBy({title});
}