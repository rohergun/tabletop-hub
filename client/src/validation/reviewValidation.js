export function validateReview(form) {
    const errors = {};

    const rating = Number(form.rating);
    if (!form.rating) {
        errors.rating = "Rating is required.";
    }
    else if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
        errors.rating = "Rating must be between 1 to 10.";
    }

    if (form.content !== undefined) {
        if (typeof form.content !== "string") {
            errors.content = "Content must be string.";
        }
        else if (form.content.trim().length > 2000) {
            errors.content = "Content can't be more than 2000 characters.";
        }
    }

    return errors;
}