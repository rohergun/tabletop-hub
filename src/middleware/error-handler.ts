import type {NextFunction, Request, Response} from "express";
import {HttpError} from "../utils/http-error";
import {ConflictError, NotFoundError, ValidationError} from "../utils/errors";

function getStatus(err: unknown): number {
    if (err instanceof HttpError) return err.status;
    if (err instanceof ValidationError) return 400;
    if (err instanceof NotFoundError) return 404;
    if (err instanceof ConflictError) return 409;

    // malformed JSON body from express.json()
    if (err instanceof SyntaxError && "type" in err && err.type === "entity.parse.failed") return 400;

    return 500;
}


export function errorHandler(err: unknown, _req: Request, res: Response, next: NextFunction) {
    if (res.headersSent) return next(err);

    const status = getStatus(err);

    if (status === 500) {
        console.error(err);
        return res.status(500).json({message: "Internal server error."});
    }

    const message = err instanceof Error ? err.message : "Request failed.";
    res.status(status).json({message});
}
