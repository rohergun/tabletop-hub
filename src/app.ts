import express, {type Request, type Response} from 'express';
import { errorHandler } from './middleware/error-handler';
import { configureSession } from './config/session.config';

const app = express();

app.use(express.json());
configureSession(app);

app.get("/", (req : Request, res : Response) => {
    res.json({"up":1})
});


app.use(errorHandler);

export default app;
