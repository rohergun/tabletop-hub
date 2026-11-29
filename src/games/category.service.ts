import {validateCategory} from "./validator/category.validator";
import {AppDataSource} from "../db/data-source";
import {ConflictError} from "../utils/errors";

const categoryRepo = AppDataSource.getRepository("categories");

export async function createCategory(body: unknown) {
    const input = validateCategory(body);

    if (! await isTitleTaken(input)) {
        throw new ConflictError(`Title name ${input} is already in use.`);
    }
    const category = {title: input};
    return await categoryRepo.save(category);
}

async function isTitleTaken(title: string) {
    return categoryRepo.existsBy({title});
}