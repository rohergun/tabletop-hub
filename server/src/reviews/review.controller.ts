import {Request, Response} from "express";
import {
    createReview,
    deleteReview,
    findReview,
    findReviewsByGame,
    findUserReviews,
    updateReview
} from "./review.service";

export async function getAllByGame(req: Request, res: Response) {
    const reviews = await findReviewsByGame(Number(req.params.gameId));
    res.json(reviews);
}

export async function getByUser(req: Request<{gameId: string}>, res: Response) {
    const review = await findUserReviews(req.session.userId!, Number(req.params.gameId));
    res.json(review);
}

export async function get(req: Request, res: Response) {
    const review = await findReview(Number(req.params.id));
    res.json(review);
}

export async function create(req: Request<{gameId: string}>, res: Response) {
    const review = await createReview(req.session.userId!, Number(req.params.gameId), req.body);
    res.status(201).json(review);
}

export async function update(req: Request<{gameId: string}>, res: Response) {
    const review = await updateReview(req.session.userId!, Number(req.params.gameId), req.body);
    res.json(review);
}

export async function remove(req: Request<{gameId: string}>, res: Response) {
    await deleteReview(req.session.userId!, Number(req.params.gameId));
    res.status(204).end();
}
