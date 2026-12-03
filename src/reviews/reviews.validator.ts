import {ValidationError} from "../utils/errors";

export function validateReview(body: unknown) {
    if (typeof body !== "object" || body === null) {
        throw new ValidationError("Request body must be object");
    }

    const data = body as Record<string, unknown>;

    return {
        rating: validateRating(data.rating),
        isRecommended: validateIsRecommended(data.isRecommended),
        content: validateContent(data.content)
    };
}

function validateRating(data: unknown) {
    if (typeof data !== "number" || !Number.isInteger(data)) {
        throw new ValidationError("Rating must be a whole number.");
    }
    if (data < 1 || data > 10) {
        throw new ValidationError("Rating must be between 1 to 10.");
    }
    return data;
}

function validateIsRecommended(data: unknown) {
    if (data === undefined) {
        return true;
    }
    if (typeof data !== "boolean") {
        throw new ValidationError("isRecommended must be true or false.");
    }
    return data;
}

function validateContent(data: unknown) {
    if (data === undefined || data === null) {
        return null;
    }
    if (typeof data !== "string") {
        throw new ValidationError("Content must be string.");
    }
    const content = data.trim();
    if (content.length === 0) {
        return null;
    }
    if (content.length > 2000) {
        throw new ValidationError("Content can't be more then 2000 characters.");
    }
    return content;
}
