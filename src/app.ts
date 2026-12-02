import express, {type Request, type Response} from 'express';
import { errorHandler } from './middleware/error-handler';
import { configureSession } from './config/session.config';
import { authRouter } from './auth/auth.routes';
import {userRouter} from "./users/user.routes";
import {categoryRoutes} from "./games/category.routes";

const app = express();

app.use(express.json());
configureSession(app);

app.get("/", (req : Request, res : Response) => {
    res.json({"up":1})
});

app.use("/v1/api/auth", authRouter);
app.use("/v1/api/users", userRouter);
app.use("/v1/api/categories", categoryRoutes);


app.use(errorHandler);

export default app;
