import {AppDataSource} from "../db/data-source";
import {toUserResponse, User} from "./user.entity";
import {validateUpdateInput} from "./user.validator";
import {ConflictError, NotFoundError, ValidationError} from "../utils/errors";
import {hashPassword} from "../auth/password.service";
import {HttpError} from "../utils/http-error";


const userRepo = AppDataSource.getRepository(User);

export async function findUserById(id : number) {
    const user = await userRepo.findOneBy({id});
    if (!user) {
        throw new NotFoundError(`User with id ${id} not found.`);
    }
    return user;
}

export async function findUserByUsername(userName: string) {
    const user = await userRepo.findOneBy({userName});
    if (!user) {
        throw new NotFoundError(`User with username ${userName} not found.`);
    }
    return user;
}

export async function findAllUsers(page: number, limit: number) {
    const [users, total] = await userRepo.findAndCount({
        order: {id: "ASC"},
        skip: (page - 1) * limit,
        take: limit
    });

    return {
        data: users.map(toUserResponse),
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
    };
}

export async function updateUserRole(actorId: number, targetId: number, role: unknown ) {
    if (!Number.isInteger(targetId) || targetId < 1) {
        throw new ValidationError("Invalid user id.");
    }
    if (role !== "user" && role !== "curator") {
        throw new ValidationError("Role must be 'user' or 'curator'.");
    }
    if (actorId === targetId) {
        throw new HttpError(403,"You cannot change your own role.");
    }

    const user = await findUserById(targetId);
    if (user.role === "admin") {
        throw new HttpError(403, "Admin cannot demoted");
    }
    user.role = role;
    return toUserResponse(await userRepo.save(user));
}

export async function updateUserProfile(id: number, body : unknown)  {
    const {password, ...input} = validateUpdateInput(body);
    const user = await findUserById(id);

    if (input.email && input.email !== user.email && await isEmailTaken(input.email)) {
        throw new ConflictError("Email is already in use.");
    }
    userRepo.merge(user, input);

    if (password) {
        user.passwordHash = await hashPassword(password);
    }

    return userRepo.save(user);
}

export async function deleteUser(id: number) {
    await userRepo.delete(id);
    return;
}

export async function isEmailTaken(email: string) :Promise<boolean>{
    return userRepo.existsBy({email});
}

export async function isUserNameTaken(userName: string):Promise<boolean> {
    return userRepo.existsBy({userName});
}