# TableTopHub

1. [Requirements](#requirements)
2. [Running Locally](#running-locally)
   * [Installing dependencies](#1-install-dependencies)
   * [Creating Database with sample data](#2-create-the-database-with-sample-data)
3. [Starting The App](#3-start-the-app)
4. [Demo accounts](#demo-accounts)
5. [Database](#database)


- **Backend:** Node.js, Express, TypeORM, SQLite
- **Frontend:** React (Vite)

## Requirements

- Node.js 20 or newer (built and tested on Node 24)
- npm

## Running Locally

### 1. Install dependencies

```bash
cd server
npm install

cd ../client
npm install
```

### 2. Create the database with sample data

```bash
cd server

npm run seed # Creates the database (if missing) and uploads demo accounts and demo data.

npm run init-admin # Optional: assigns the admin role to admin account again.
```

To reset everything to the initial setup, delete `server/database.db` and run `npm run seed` again.


### 3. Start the app

Use two terminals:

```bash
# terminal 1
cd server
npm run dev
```

```bash
# terminal 2
cd client
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

The backend runs on http://localhost:3000. The frontend forwards all `/v1/api` requests there, so there's nothing to configure.

## Demo accounts

All demo accounts use the password `password123`.

| Role    | Email            | What they can do                                |
|---------|------------------|-------------------------------------------------|
| Admin   | admin@admin.com  | Everything a curator can, plus change user roles |
| Curator | curator@demo.com | Add, edit and delete games and categories       |
| User    | user@demo.com    | Write, edit and delete their own reviews        |

## Database

- The app uses SQLite, so no separate database server is needed. Everything is stored in `server/database.db`.
- The database location is set in `server/src/db/data-source.ts`.
- Tables are created automatically from the entity files when the server or the seed script starts. `server/src/db/schema.sql` shows the same structure for reference.
