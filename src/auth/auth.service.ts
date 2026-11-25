import {validateLoginInput, validateRegisterInput} from "../validator/user.validator";
import {AppDataSource} from "../db/data-source";
import {User} from "../model/user.entity";
import {isEmailTaken, isUserNameTaken} from "../service/user.service";
import {ConflictError} from "../utils/errors";
import {comparePassword, hashPassword} from "./password-service";
import {HttpError} from "../utils/http-error";

const userRepo = AppDataSource.getRepository(User);

export async function registerUser(data: unknown) {
    const registerInput = validateRegisterInput(data);

    if (await isUserNameTaken(registerInput.userName)) {
        throw new ConflictError(`Username ${registerInput.userName} is already exists.`);
    }
    if (await isEmailTaken(registerInput.email)) {
        throw new ConflictError("Email is already taken.");
    }
    const passwordHash = await hashPassword(registerInput.password);
    const newUser = {
        userName: registerInput.userName,
        email: registerInput.email,
        firstName: registerInput.firstName,
        lastName: registerInput.lastName,
        passwordHash
    };
    return await userRepo.save(newUser);
}

export async function authenticateUser(data: unknown) {
    const {email, password} = validateLoginInput(data);

    const user = await userRepo
        .createQueryBuilder("user")
        .addSelect("user.passwordHash")
        .where("user.email = :email", {email})
        .getOne();

    if (!user || !(await comparePassword(password, user.passwordHash))) {
        throw new HttpError(401, "Invalid email or password.");
    }

    return user.id;
}