pragma foreign_keys = on;

create table users (
    id integer primary key,
    username text not null,
    email text not null,
    firstname text not null,
    lastname text not null,
    passwordhash text not null,
    bio text,
    user_role text not null default 'user'
        check (user_role in ('user', 'curator', 'admin')),
    created_at text not null default current_timestamp,
    deleted_at text
);

create unique index uq_users_usernames on users(username) where deleted_at is null;
create unique index uq_users_email on users(email) where deleted_at is null;

create table game_types (
    id integer primary key,
    title text not null unique,
    type_description text
);

create table categories (
    id integer primary key,
    name text not null unique,
    category_description text
);

create table games ( 
    id integer primary key,
    title text not null,
    game_description text not null,
    game_type_id integer references game_types(id) on delete set null,
    published_year integer not null,
    min_players integer not null check (min_players >= 1),
    max_players integer not null check (max_players >= min_players),
    min_age integer,
    complexity integer check (complexity between 1 and 5),
    cover_url text,
    publisher text,
    created_at text not null default current_timestamp,
    updated_at text not null default current_timestamp,
    deleted_at text
);

create table game_categories (
    game_id integer not null references games(id) on delete cascade,
    category_id integer not null references categories(id) on delete cascade,
    primary key (game_id, category_id)
);

create table game_lists ( 
    id integer primary key, 
    user_id integer not null references users(id) on delete cascade,
    list_name text not null,
    list_description text,
    is_public integer not null default 1 check (is_public in (0, 1)),
    created_at text not null default current_timestamp,
    updated_at text not null default current_timestamp,
    unique (user_id, list_name)
);

create table game_list_items ( 
    list_id integer not null references game_lists(id) on delete cascade,
    game_id integer not null references games(id) on delete cascade,
    added_at text not null default current_timestamp,
    primary key (list_id, game_id)
);

create table reviews (
    id integer primary key,
    user_id integer not null references users(id),
    game_id integer not null references games(id),
    rating integer not null check (rating between 1 and 10),
    content text,
    created_at text not null default current_timestamp,
    updated_at text not null default current_timestamp,
    unique (user_id, game_id)
);

