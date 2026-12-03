import {Request, Response, NextFunction} from "express";
import {HttpError} from "../utils/http-error";


export function requireAuth(req:Request, res:Response, next:NextFunction) {
    if (!req.session.userId) {
        return next(new HttpError(401, "You must be logged in."));
    }
    next();
}