import {Request, Response} from "express";
import {
    createCategory,
    deleteCategory,
    findAllCategories,
    findCategoryById,
    updateCategory
} from "./service/category.service";
import {HttpError} from "../utils/http-error";

export async function create(req:Request, res:Response) {
    const category = await createCategory(req.body);
    res.status(201).json(category);
}

export async function getAll(_req: Request, res:Response) {
    const categories = await findAllCategories();

    res.json(categories.map(category => ({
        id: category.id,
        title: category.title
    })));
}

export async function get(req: Request, res: Response) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        throw new HttpError(400, "Category id must be a whole positive number.");
    }
    const category = await findCategoryById(id);

    res.json({
        id: category.id,
        title: category.title
    });
}

export async function update(req:Request<{id: string}>, res: Response) {

    const category  = await updateCategory(Number(req.params.id), req.body);

    res.json({
        id: category.id,
        title: category.title
    });
}

export async function remove(req:Request, res: Response) {
    await deleteCategory(Number((req.params.id)));

    res.status(204).end();
}