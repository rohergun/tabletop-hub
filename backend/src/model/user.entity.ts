import { Column, DeleteDateColumn, Entity, Index } from "typeorm";
import { BaseEntity } from "./common.model";

export const USER_ROLES = ['user', 'curator', 'admin'] as const;
export type UserRole = typeof USER_ROLES[number];

@Index("uq_users_username", ["userName"], {unique:true, where:"deleted_at is null"})
@Index("uq_users_email", ["email"], {unique:true, where:"deleted_at is null"})
@Entity("users")
export class User extends BaseEntity {
    @Column({ type: "text", name: "username" })
    userName: string;

    @Column({ type: "text" })
    email: string;

    @Column({ type: "text", name: "firstname" })
    firstName: string;

    @Column({ type: "text", name: "lastname" })
    lastName: string;

    @Column({ type: "text", name: "passwordhash" })
    passwordHash: string;

    @Column({ type: "text", nullable: true })
    bio: string | null;

    @Column({ type: "simple-enum", name: "user_role", enum: USER_ROLES, default: "user" })
    role: UserRole;

    @DeleteDateColumn({ name: "deleted_at" })
    deletedAt: Date | null;
}

export type CreateUser = Pick<User, 'userName' | 'email' | 'firstName' | 'lastName' | 'passwordHash' | 'bio'> & {
    role?: UserRole;
};

export type UpdateUser = Partial<
    Pick<User, 'userName' | 'email' | 'firstName' | 'lastName' | 'bio'>
>;
