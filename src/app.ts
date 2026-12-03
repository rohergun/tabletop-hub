import express, {type Request, type Response} from 'express';
import { errorHandler } from './middleware/error-handler';
import { configureSession } from './config/session.config';
import { authRouter } from './auth/auth.routes';
import {userRouter} from "./users/user.routes";
import {categoryRouter} from "./games/category.routes";
import {gameRouter} from "./games/games.routes";
import {reviewRouter} from "./reviews/review.routes";

const app = express();

app.use(express.json());
configureSession(app);

app.get("/", (req : Request, res : Response) => {
    res.json({"up":1})
});

app.use("/v1/api/auth", authRouter);
app.use("/v1/api/users", userRouter);
app.use("/v1/api/categories", categoryRouter);
app.use("/v1/api/games", gameRouter);
app.use("/v1/api", reviewRouter);

app.use(errorHandler);

export default app;
