import express, {type Request, type Response} from 'express';
import { errorHandler } from './middleware/error-handler';

const app = express();

app.use(express.json());

app.get("/", (req : Request, res : Response) => {
    res.json({"up":1})
});


app.use(errorHandler);

export default app;
