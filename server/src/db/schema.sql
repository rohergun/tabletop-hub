pragma foreign_keys = on;

create table users (
    id integer primary key autoincrement,
    username text not null unique,
    email text not null unique,
    firstname text not null,
    lastname text not null,
    passwordhash text not null,
    user_role varchar not null default 'user'
        check (user_role in ('user', 'curator', 'admin')),
    created_at datetime not null default (datetime('now'))
);

create table categories (
    id integer primary key autoincrement,
    title text not null unique
);

create table games (
    id integer primary key autoincrement,
    title text not null unique,
    game_description text not null,
    published_year integer not null,
    min_players integer not null check (min_players >= 1),
    max_players integer not null check (max_players >= min_players),
    min_age integer,
    complexity integer not null check (complexity between 1 and 5),
    publisher text,
    created_at datetime not null default (datetime('now')),
    updated_at datetime not null default (datetime('now'))
);

create table game_categories (
    game_id integer not null references games(id) on delete cascade,
    category_id integer not null references categories(id) on delete restrict,
    primary key (game_id, category_id)
);

create table reviews (
    id integer primary key autoincrement,
    user_id integer not null references users(id) on delete cascade,
    game_id integer not null references games(id) on delete cascade,
    rating integer not null check (rating between 1 and 10),
    is_recommended boolean not null default 1,
    content text,
    created_at datetime not null default (datetime('now')),
    updated_at datetime not null default (datetime('now')),
    unique (user_id, game_id)
);

create table sessions (
    id text primary key,
    json text not null,
    "expiredAt" integer not null,
    "destroyedAt" datetime
);

create index idx_sessions_expired_at on sessions ("expiredAt");
