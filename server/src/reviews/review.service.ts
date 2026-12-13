import {AppDataSource} from "../db/data-source";
import {Review} from "./review.entity";
import {ConflictError, NotFoundError} from "../utils/errors";
import {validateReview} from "./review.validator";
import {findGameById} from "../games/service/game.service";


const reviewRepo = AppDataSource.getRepository(Review);

export async function findReviewsByGame(gameId: number) {
    await findGameById(gameId);

    return await reviewRepo.find({
        where: {gameId},
        relations: {user: true},
        select: {
            id: true,
            rating: true,
            isRecommended: true,
            content: true,
            user: {id: true, userName: true}
        },
        order: {id: "desc"}
    });
}

export async function findUserReviews(userId: number, gameId: number) {
    const review = await reviewRepo.findOneBy({userId, gameId});
    if (!review) {
        throw new NotFoundError("You haven't make a review to this game.");
    }
    return review;
}

export async function findReview(id: number) {
    const review = await reviewRepo.findOneBy({id});
    if (!review) {
        throw new NotFoundError(`Review not found.`);
    }
    return review;
}

export async function createReview(userId: number, gameId: number, request: unknown) {
    const data = validateReview(request);

    await findGameById(gameId);

    const existing = await reviewRepo.findOneBy({userId, gameId});
    if (existing) {
        throw new ConflictError("You already reviewed this game.");
    }

    const newReview = {
        userId,
        gameId,
        rating: data.rating,
        isRecommended: data.isRecommended,
        content: data.content
    };

    return await reviewRepo.save(newReview);
}

export async function updateReview(userId: number, gameId: number, request: unknown) {
    const review = await reviewRepo.findOneBy({userId, gameId});
    if (!review) {
        throw new NotFoundError("You dont have review to update for this game.");
    }
    const data = validateReview(request);

    reviewRepo.merge(review, data);
    return await reviewRepo.save(review);
}

export async function deleteReview(userId: number, gameId: number) {
    const review = await reviewRepo.findOneBy({userId, gameId});
    if (!review) {
        throw new NotFoundError("You dont have review for this game.");
    }
    await reviewRepo.delete(review.id);
}