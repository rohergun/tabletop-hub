import express, {type Express, type Request, type Response} from 'express';

const app = express();
const PORT = 3000;

app.get("/", (req : Request, res : Response) => {
    res.json({"up":1})
});

app.listen(PORT, () => {
    console.log(`Server is listening on http://localhost:${PORT}`);
});