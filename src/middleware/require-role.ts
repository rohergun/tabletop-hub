import type { Request, Response, NextFunction } from "express";
import {UserRole} from "../users/user.entity";
import {HttpError} from "../utils/http-error";
import {findUserById} from "../users/user.service";


const ROLE_RANK: Record<UserRole, number> = {user:0, curator:1, admin:2};

export function requireRole(minRole: UserRole) {

    return async (req: Request, res: Response, next: NextFunction) => {
        if (!req.session.userId) {
            return next(new HttpError(401, "You must be logged in."));
        }
        const user = await findUserById(req.session.userId);

        if (ROLE_RANK[user.role] < ROLE_RANK[minRole]) {
            return next(new HttpError(403, "You do not have permission."));
        }
        res.locals.user = user;
        next();
    }
}
