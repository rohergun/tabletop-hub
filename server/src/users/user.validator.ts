import { ValidationError } from "../utils/errors";
import type {LoginInput, RegisterInput, UpdateUserInput} from "./user.entity";

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const USERNAME_PATTERN = /^[a-z0-9_.]+$/;

export function validateRegisterInput(data: unknown): RegisterInput{
    const {userName, email, firstName, lastName, password} = (data ?? {}) as Record<string, unknown>;

    return {
        userName: validateUsername(userName),
        email: validateEmail(email),
        firstName: validateFirstName(firstName),
        lastName: validateLastName(lastName),
        password: validatePassword(password)
    };
}

export function validateLoginInput(data: unknown): LoginInput {
    const {email, password} = (data ?? {}) as Record<string, unknown>;

    if (typeof password !== "string" || password.length === 0) {
        throw new ValidationError("Password is required.");
    }

    return {email: validateEmail(email), password};
}

export function validateUpdateInput(data: unknown): UpdateUserInput {
    const {email, firstName, lastName, password} = (data ?? {}) as Record<string, unknown>;
    const result : UpdateUserInput = {};

    if (email !== undefined) result.email = validateEmail(email);
    if (firstName !== undefined) result.firstName = validateFirstName(firstName);
    if (lastName !== undefined) result.lastName = validateLastName(lastName);
    if (password !== undefined) result.password = validatePassword(password);

    if (Object.keys(result).length === 0) {
        throw new ValidationError("Nothing to update.");
    }

    return result;
}

function validatePassword(value: unknown):string {
    if (typeof value !== "string") throw new ValidationError("Password is required");
    if (value.length < 8 || value.length > 40)
        throw new ValidationError("Password length must be between 8-40 characters");

    return value;
}

function validateUsername(value: unknown): string {
    if (typeof value !== "string") {
        throw new ValidationError("Username must be non-empty string.");
    }
    const userName = value.trim().toLowerCase();
    if (!USERNAME_PATTERN.test(userName)) {
        throw new ValidationError("Username only contains letters, numbers, _ and .");
    }
    if (userName.length < 3 || userName.length > 20) {
        throw new ValidationError("UserName must be between 3-20 characters");
    }
    return userName;
}

function validateEmail(value: unknown): string {
    if (typeof value !== "string") {
        throw new ValidationError("Email must be non-empty string.");
    }
    const email = value.trim().toLowerCase();
    if (!EMAIL_PATTERN.test(email)) {
        throw new ValidationError("Invalid email, example usage: joe@example.com");
    }
    return email;
}

function validateFirstName(value: unknown): string {
    if (typeof value !== "string") {
        throw new ValidationError("First name must be non-empty string.");
    }
    if (value.trim().length < 2 || value.trim().length > 50) {
        throw new ValidationError("First name must be between 2-50 characters");
    }
    return value.trim();
}

function validateLastName(value: unknown): string {
    if (typeof value !== "string") {
        throw new ValidationError("Last name must be non-empty string.");
    }
    if (value.trim().length < 2 || value.trim().length > 50) {
        throw new ValidationError("Last name must be between 2-50 characters");
    }
    return value.trim();
}

