// @ts-ignore
import fs from "node:fs";
// @ts-ignore
import Database from "better-sqlite3";
import {AppDataSource} from "../src/db/data-source";


async function main() {
    const file = process.argv[2];
    const sql = fs.readFileSync(file, "utf8");


    await AppDataSource.initialize();
    await AppDataSource.destroy();

    const db = new Database("database.db");
    db.exec(sql);
    db.close();

    console.log(`Ran ${file}`);
}

main();
