import type {Express} from "express";
import {AppDataSource} from "../db/data-source";
import {Session} from "../model/session.entity";
import session from "express-session";
import {TypeormStore} from "connect-typeorm";

export function configureSession(app: Express) {
    const sessionRepo = AppDataSource.getRepository(Session);

    app.use(
        session({
            name: "sid",
            secret: process.env.SESSION_SECRET || "session-secret-change-me",
            resave: false,
            saveUninitialized: false,
            store: new TypeormStore({ttl: 86400}).connect(sessionRepo as any),
            cookie: {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                maxAge: 24 * 60 * 60 * 1000,
            },
        })
    );
}
