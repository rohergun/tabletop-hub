import type {User} from "../users/user.entity";

declare global {
    namespace Express {
        interface Locals {
            user?: User;
        }
    }
}

export {};