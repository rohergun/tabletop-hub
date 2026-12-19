import type {Request, Response} from "express";
import {
    deleteUser,
    findAllUsers,
    findUserById,
    findUserByUsername,
    updateUserProfile,
    updateUserRole
} from "./user.service";
import {toUserResponse} from "./user.entity";
import {destroySession} from "../auth/auth.controller";
import {validatePagination} from "../games/validator/pagination.validator";


export async function getUserProfile(req: Request, res: Response) {
    const user = await findUserById(req.session.userId!);
    res.json(toUserResponse(user));
}

export async function update(req: Request, res: Response) {
    const user = await updateUserProfile(req.session.userId!, req.body);
    return res.json(toUserResponse(user));
}

export async function getAll(req: Request, res: Response) {
    const {page, limit} = validatePagination(req.query);
    const users = await findAllUsers(page, limit);

    return res.json(users);
}

export async function changeRole(req: Request<{id: string}>, res: Response) {
    const user = await updateUserRole(req.session.userId!,
        Number(req.params.id), req.body?.role);
    return res.json(user);
}

export async function get(req: Request<{ userName: string }>, res: Response) {
    const userName = req.params.userName.toLowerCase();
    const user = await findUserByUsername(userName);
    return res.json({
        id: user.id,
        userName: user.userName,
        createdAt: user.createdAt
    });
}

export async function deleteUserProfile(req:Request, res:Response) {
    await deleteUser(req.session.userId!);
    await destroySession(req);
    res.clearCookie("sid");
    res.status(204).end();
}