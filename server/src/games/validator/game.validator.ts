import {ValidationError} from "../../utils/errors";

export function validateGame(body: unknown) {
    if (typeof body !== "object" || body === null) {
        throw new ValidationError("Request body must be an object.");
    }
    const data = body as Record<string, unknown>;

    const {minPlayers, maxPlayers} = validatePlayers(data.minPlayers, data.maxPlayers);

    return {
        title: validateTitle(data.title),
        description: validateDescription(data.description),
        minPlayers,
        maxPlayers,
        complexity: validateComplexity(data.complexity),
        minAge: validateMinAge(data.minAge),
        publishedYear: validatePublishedYear(data.publishedYear),
        publisher: validatePublisher(data.publisher),
        categoryIds: validateCategoryIds(data.categoryIds)
    };
}

function validateCategoryIds(data: unknown) {
    if (!Array.isArray(data) || data.length === 0) {
        throw new ValidationError("Category must be non empty array.");
    }
    if (!data.every((id) => typeof id === "number" && Number.isInteger(id) && id > 0)) {
        throw new ValidationError("Each category id must be whole positive number.");
    }
    return Array.from(new Set(data as number[]));
}

function validateTitle(data: unknown) {
    if (typeof data !== "string") {
        throw new ValidationError("Title must be non empty string.");
    }
    const title = data.trim();
    if (title.length < 2 || title.length >= 100) {
        throw new ValidationError("Title name must be between 2 to 100 characters.");
    }
    return title.toLowerCase();
}

function validateDescription(data: unknown) {
    if (typeof data !== "string") {
        throw new ValidationError("Description must be string.");
    }
    const description = data.trim();
    if (description.length <= 20 || description.length >= 500) {
        throw new ValidationError("Description must be between 20 to 500 characters.");
    }
    return description;
}

function validateComplexity(data: unknown) {
    if (typeof data !== "number" || !Number.isInteger(data)) {
        throw new ValidationError("Enter a valid whole number.");
    }
    if (data < 1 || data > 5) {
        throw new ValidationError("Complexity should be between 1 to 5 scores.");
    }
    return data;
}

function validatePublishedYear(data: unknown) {
    if (typeof data !== "number" || !Number.isInteger(data)) {
        throw new ValidationError("Enter a valid whole number.");
    }
    if (data < 1900 || data > new Date().getFullYear()) {
        throw new ValidationError(`Published year should be greater then 1900 and can't be more then current year.`);
    }
    return data;
}

function validatePlayers(min: unknown, max: unknown) {

    if (typeof min !== "number" || !Number.isInteger(min)) {
        throw new ValidationError("Minimum players must be valid whole number for.");
    }
    if (typeof max !== "number" || !Number.isInteger(max)) {
        throw new ValidationError("Minimum players must be valid whole number.");
    }
    if (min < 1) {
        throw new ValidationError("Minimum required players cant be less then '1'.");
    }
    if (max < min){
        throw new ValidationError(`Maximum required players cant be less then minimum players:${min}.`);
    }
    return {minPlayers: min, maxPlayers: max};
}

function validateMinAge(data: unknown) {
    if (data === undefined || data === null) {
        return null;
    }
    if (typeof data !== "number" || !Number.isInteger(data)) {
        throw new ValidationError("Enter a valid whole number.");
    }
    if (data < 0 || data > 18) {
        throw new ValidationError("Minimum age is between 0 to 18.");
    }
    return data;
}

function validatePublisher(data: unknown) {
    if (data === undefined || data === null) {
        return null;
    }
    if (typeof data !== "string") {
        throw new ValidationError("Publisher name must be string.");
    }
    const publisher = data.trim();
    if (publisher.length === 0){
        return null;
    }
    return publisher;
}