const CURRENT_YEAR = new Date().getFullYear();

export function validateGame(form) {
    const errors = {};
    validateTitle(form.title, errors);
    validateDescription(form.description, errors);
    validatePlayers(form.minPlayers, form.maxPlayers, errors);
    validateComplexity(form.complexity, errors);
    validateMinAge(form.minAge, errors);
    validatePublishedYear(form.publishedYear, errors);
    validatePublisher(form.publisher, errors);
    validateCategoryIds(form.categoryIds, errors);

    return errors;
}

function validateTitle(data, errors) {
    const title = data.trim();
    if (!title) {
        errors.title = "Title is required.";
    }
    else if (title.length < 2 || title.length > 99) {
        errors.title = "Title must be 2 to 99 characters.";
    }
}

function validateDescription(data, errors) {
    const description = data.trim();
    if (!description) {
        errors.description = "Description is required.";
    }
    else if (description.length < 21 || description.length > 499) {
        errors.description = "Description must be 21 to 499 characters.";
    }
}

function validatePlayers(minData, maxData, errors) {
    const min = Number(minData);
    const max = Number(maxData);

    if (minData === "") {
        errors.minPlayers = "Minimum players is required.";
    }
    else if (!Number.isInteger(min) || min < 1) {
        errors.minPlayers = "Minimum players must be a whole number of 1 or more.";
    }

    if (maxData === "") {
        errors.maxPlayers = "Maximum players is required.";
    }
    else if (!Number.isInteger(max) || max < 1) {
        errors.maxPlayers = "Maximum players must be a whole number of 1 or more.";
    }
    else if (!errors.minPlayers && max < min) {
        errors.maxPlayers = `Maximum players can't be less than minimum players (${min}).`;
    }
}

function validateComplexity(data, errors) {
    const complexity = Number(data);
    if (data === "") {
        errors.complexity = "Complexity is required.";
    }
    else if (!Number.isInteger(complexity) || complexity < 1 || complexity > 5) {
        errors.complexity = "Complexity must be between 1 to 5.";
    }
}

function validateMinAge(data, errors) {
    if (data === "") {
        return;
    }
    const minAge = Number(data);
    if (!Number.isInteger(minAge) || minAge < 0 || minAge > 18) {
        errors.minAge = "Minimum age must be a whole number between 0 to 18.";
    }
}

function validatePublishedYear(data, errors) {
    const year = Number(data);
    if (data === "") {
        errors.publishedYear = "Published year is required.";
    }
    else if (!Number.isInteger(year) || year < 1900 || year > CURRENT_YEAR) {
        errors.publishedYear = `Published year must be between 1900 and ${CURRENT_YEAR}.`;
    }
}

function validatePublisher(data, errors) {
    if (typeof data !== "string") {
        errors.publisher = "Publisher name must be text.";
    }
}

function validateCategoryIds(data, errors) {
    if (!Array.isArray(data) || data.length === 0) {
        errors.categoryIds = "Choose at least one category.";
    }
}
