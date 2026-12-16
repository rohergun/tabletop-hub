import {AppDataSource} from "../db/data-source";
import {User} from "./user.entity";
import {validateUpdateInput} from "./user.validator";
import {ConflictError, NotFoundError} from "../utils/errors";
import {hashPassword} from "../auth/password.service";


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