import db from "../db/database";
import type { CreateUser, UpdateUser, User } from "../model/user.model";

const COLS = `
  id, username AS userName, email, firstname AS firstName, lastname AS lastName,
  passwordhash AS passwordHash, bio, user_role AS role,
  created_at AS createdAt, deleted_at AS deletedAt`;


export function create(
    {userName, email, firstName, lastName, 
    passwordHash, bio, role = 'user'}:CreateUser) {
    db.prepare(`insert into users (username, email, firstname, lastname, passwordhash, bio, user_role, created_at)
        values (?, ?, ?, ?, ?, ?, ?, ?)`)
        .run([userName, email, firstName, lastName, passwordHash, bio, role, new Date().toISOString()])
}

export function findAll() {
    db.prepare(`select ${COLS} from users where deleted_at is null`).all() as User[];
}

export function findById(id : number): User | undefined{
    return db.prepare(`
        select ${COLS} from users
        where id = ? and deleted_at is null`)
        .get(id) as User | undefined;
}

export function findByEmail(email : string): User | undefined {
    return db.prepare(`
        select ${COLS} from users where email = ? and deleted_at is null`)
    .get([email]) as User | undefined;
    
}

export function findByUsername(username : string): User | undefined {
    return db.prepare(`
        select ${COLS} from users where username = ? and deleted_at is null`)
        .get(username) as User | undefined;
}

export function updateUserProfile(id : number, {userName, email, firstName, lastName, bio}:UpdateUser) {
    db.prepare(`
        update users set
        username = coalesce(?, username),
        email = coalesce(?, email),
        firstname = coalesce(?, firstname),
        lastname = coalesce(?, lastname),
        bio = coalesce(?, bio)
        where id = ? and deleted_at is null`)
        .run([userName ?? null, email ?? null, firstName ?? null, lastName ?? null, bio ?? null, id]);
}

export function deleteUser(id : number) {
    db.prepare(`update users set deleted_at = ? where id = ? and deleted_at is null`)
    .run([new Date().toISOString(), id]);
}

