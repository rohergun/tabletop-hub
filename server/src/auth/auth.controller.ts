import type {Request, Response} from "express";
import {authenticateUser, registerUser} from "./auth.service";
import {toUserResponse} from "../users/user.entity";
import {findUserById} from "../users/user.service";


export async function register(req:Request, res:Response) {
    const user = await registerUser(req.body);

    await regenerateSession(req);
    req.session.userId = user.id;

    res.status(201).json(toUserResponse(user));
}

export async function login(req:Request, res:Response) {
    const userId = await authenticateUser(req.body);

    await regenerateSession(req);
    req.session.userId = userId;

    const user = await findUserById(userId);
    return res.json(toUserResponse(user));
}

export async function logout(req:Request, res:Response) {
    await destroySession(req);
    res.clearCookie("sid");
    res.status(204).end();
}


function regenerateSession(req: Request) {
    return new Promise<void>((resolve, reject) =>
        req.session.regenerate(err => (err ? reject(err) : resolve()))
    );
}

export function destroySession(req: Request) {
    return new Promise<void>((resolve, reject) =>
        req.session.destroy(err => (err ? reject(err) : resolve()))
    );
}