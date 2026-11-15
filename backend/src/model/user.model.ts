import type { BaseEntity } from "./common.model";


export type UserRole = 'user' | 'curator' | 'admin';

export interface User extends BaseEntity{
    userName : string;
    email : string;
    firstName : string;
    lastName : string;
    passwordHash : string;
    bio : string | null;
    role : UserRole;
    deletedAt : string | null;
}

export type CreateUser = Omit<User, 'id' | 'createdAt' | 'deletedAt' | 'role'> & {
    role?:UserRole;    
};

export type UpdateUser = Partial<
    Pick<User, 'userName' | 'email' | 'firstName' | 'lastName' | 'bio'>
>;
