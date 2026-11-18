import express, {type Request, type Response} from 'express';
import { AppDataSource } from './db/data-source';

const app = express();
const PORT = 3000;

app.get("/", (req : Request, res : Response) => {
    res.json({"up":1})
});

async function main() {
    await AppDataSource.initialize();
    console.log("Database connected");

    app.listen(PORT, () => {
        console.log(`Server is listening on http://localhost:${PORT}`);
    });
}

main().catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
});
