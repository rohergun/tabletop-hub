import {validateCategory} from "./validator/category.validator";
import {AppDataSource} from "../db/data-source";
import {ConflictError, NotFoundError} from "../utils/errors";
import {Category} from "./category.entity";

const categoryRepo = AppDataSource.getRepository(Category);

export async function findAllCategories() {
    return await categoryRepo.find({order: {id: "desc"}});
}

export async function createCategory(body: unknown) {
    const input = validateCategory(body);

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

export async function updateCategory(id: number, request: unknown) {
    const category = await findCategoryById(id);
    if (!category) throw new NotFoundError(`Category with ${id} not found.`);

    const input = validateCategory(request);
    if (await isTitleTaken(input)) {
        throw new ConflictError(`Title name ${input} is already in use.`);
    }

    category.title = input;
    return await categoryRepo.save(category);
}

export async function deleteCategory(id: number) {
    const category = await categoryRepo.findBy({id});
    if (!category) {
        throw new NotFoundError(`Category with ${id} not found.`);
    }
    await categoryRepo.delete(id);
}

async function isTitleTaken(title: string) {
    return categoryRepo.existsBy({title});
}