import {ValidationError} from "../../utils/errors";


export function validatePagination(query: Record<string, unknown>) {
    const page = query.page !== undefined ? Number(query.page) : 1;
    const limit = query.limit !== undefined ? Number(query.limit) : 5;

    if (!Number.isInteger(page) || page < 1) {
        throw new ValidationError("Page must be a whole number of 1 or more.");
    }
    if (!Number.isInteger(limit) || limit < 1 || limit > 20) {
        throw new ValidationError("Limit must be a whole number between 1 and 20.");
    }
    return {page, limit};
}