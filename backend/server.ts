import app from './src/app';
import { AppDataSource } from './src/db/data-source';

const PORT = Number(process.env.PORT ?? 3000);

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
