BEGIN TRANSACTION;
-- password = password123 for demo accounts
INSERT OR IGNORE INTO users (username, email, firstname, lastname, passwordhash, user_role) VALUES
    ('admin',   'admin@admin.com',  'Admin',   'User',    '$2b$10$8uEtPAWfwGXfCnC9VQsiOeLzzW38/sfOcK9KF4Nhx9HpsNIu5klWa', 'admin'),
    ('curator', 'curator@demo.com', 'Cora',    'Curator', '$2b$10$8uEtPAWfwGXfCnC9VQsiOeLzzW38/sfOcK9KF4Nhx9HpsNIu5klWa', 'curator'),
    ('player',  'user@demo.com',    'Pat',     'Player',  '$2b$10$8uEtPAWfwGXfCnC9VQsiOeLzzW38/sfOcK9KF4Nhx9HpsNIu5klWa', 'user');

INSERT OR IGNORE INTO categories (title) VALUES
    ('Strategy'),
    ('Family'),
    ('Party'),
    ('Cooperative'),
    ('Economic'),
    ('Card Game');

INSERT OR IGNORE INTO games (title, game_description, published_year, min_players, max_players, min_age, complexity, publisher) VALUES
    ('Catan',        'Trade, build and settle an island by collecting resources.',           1995, 3, 4, 10, 2, 'KOSMOS'),
    ('Ticket to Ride','Collect train cards and claim railway routes across the map.',         2004, 2, 5, 8,  2, 'Days of Wonder'),
    ('Pandemic',     'Work together as a team to stop four diseases spreading worldwide.',    2008, 2, 4, 8,  2, 'Z-Man Games'),
    ('Codenames',    'Two teams race to find their agents from one-word clues.',              2015, 2, 8, 14, 1, 'Czech Games Edition'),
    ('Terraforming Mars','Compete to make Mars habitable while growing your corporation.',   2016, 1, 5, 12, 3, 'FryxGames'),
    ('7 Wonders',    'Draft cards over three ages to build an ancient civilization.',         2010, 2, 7, 10, 2, 'Repos Production'),
    ('Azul',         'Draft colorful tiles to decorate the walls of a royal palace.',         2017, 2, 4, 8,  2, 'Plan B Games'),
    ('Brass: Birmingham','Build networks and industries during the industrial revolution.',  2018, 2, 4, 14, 4, 'Roxley');

INSERT OR IGNORE INTO game_categories (game_id, category_id)
SELECT g.id, c.id
FROM (
    SELECT 'Catan' AS game, 'Strategy' AS category UNION ALL
    SELECT 'Catan',             'Family'      UNION ALL
    SELECT 'Catan',             'Economic'    UNION ALL
    SELECT 'Ticket to Ride',    'Family'      UNION ALL
    SELECT 'Pandemic',          'Cooperative' UNION ALL
    SELECT 'Pandemic',          'Strategy'    UNION ALL
    SELECT 'Codenames',         'Party'       UNION ALL
    SELECT 'Codenames',         'Card Game'   UNION ALL
    SELECT 'Terraforming Mars', 'Strategy'    UNION ALL
    SELECT 'Terraforming Mars', 'Economic'    UNION ALL
    SELECT '7 Wonders',         'Card Game'   UNION ALL
    SELECT '7 Wonders',         'Strategy'    UNION ALL
    SELECT 'Azul',              'Family'      UNION ALL
    SELECT 'Brass: Birmingham', 'Economic'    UNION ALL
    SELECT 'Brass: Birmingham', 'Strategy'
) AS link
JOIN games g      ON g.title = link.game
JOIN categories c ON c.title = link.category;

COMMIT;
