import {ValidationError} from "../../utils/errors";


export function validateCategory(title: unknown) {
    if (typeof title !== "string") {
        throw new ValidationError("Title must be non empty string.");
    }
    if (title.length < 3 || title.length > 20) {
        throw new ValidationError("Title length must be between 3-20 characters.");
    }
    return title.trim().toLowerCase();
}