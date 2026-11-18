import "reflect-metadata";
import path from "node:path";
import { DataSource } from "typeorm";

const ROOT = path.resolve(__dirname, "../..");

export const AppDataSource = new DataSource({
    type: "better-sqlite3",
    database: path.join(ROOT, "database.db"),
    entities: [path.join(__dirname, "../model/*.entity.{ts,js}")],
    synchronize: true,
    logging: false,
});
