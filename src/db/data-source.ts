import "reflect-metadata";
import path from "node:path";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
    type: "better-sqlite3",
    database: "database.db",
    entities: [path.join(__dirname, "../model/*.entity.{ts,js}")],
    synchronize: true,
    logging: false,
});
