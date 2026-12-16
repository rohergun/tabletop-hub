import { Column, Entity } from "typeorm";
import { BaseEntity } from "../db/common.model";

export const USER_ROLES = ['user', 'curator', 'admin'] as const;
export type UserRole = typeof USER_ROLES[number];

@Entity("users")
export class User extends BaseEntity {
    @Column({ type: "text", name: "username", unique: true })
    userName: string;

    @Column({ type: "text", name: "email", unique: true })
    email: string;

    @Column({ type: "text", name: "firstname" })
    firstName: string;

    @Column({ type: "text", name: "lastname" })
    lastName: string;

    @Column({ type: "text", name: "passwordhash", select: false})
    passwordHash: string;

    @Column({ type: "simple-enum", name: "user_role", enum: USER_ROLES, default: "user" })
    role: UserRole;
}

export type CreateUserInput = Pick<User, 'userName' | 'email' | 'firstName' | 'lastName' | 'passwordHash'> & {
    role?: UserRole;
};

export type RegisterInput = Omit<CreateUserInput, "passwordHash" | "role"> & {password : string};

export type UpdateUserInput = Partial<Pick<User, 'email' | 'firstName' | 'lastName'>> & {password?: string};

export type LoginInput = { email: string; password: string };

export function toUserResponse(user: User) {
    return {
        id: user.id,
        userName: user.userName,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        createdAt: user.createdAt,
    }
}