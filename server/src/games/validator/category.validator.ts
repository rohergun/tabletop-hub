import {ValidationError} from "../../utils/errors";


export function validateCategory(title: unknown) {
    if (typeof title !== "string") {
        throw new ValidationError("Title must be non empty string.");
    }
    const trimmed = title.trim();
    if (trimmed.length < 3 || trimmed.length > 20) {
        throw new ValidationError("Title length must be between 3-20 characters.");
    }
    return trimmed.toLowerCase();
}