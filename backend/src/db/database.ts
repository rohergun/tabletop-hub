import Database from "better-sqlite3";
import path from "node:path";

const ROOT = path.resolve(__dirname, "../..");
const DB_PATH = path.join(ROOT, "database.db");
// const SCHEMA_PATH = path.join(ROOT, "src/db/schema.sql");

const db = new Database(DB_PATH);
db.pragma("journal_mode = wal");
db.pragma("foreign_keys = on");

export default db;