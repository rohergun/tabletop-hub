# TableTopHub

1. [Requirements](#requirements)
2. [Running Locally](#running-locally)
   * [Installing dependencies](#1-install-dependencies)
   * [Creating Database with sample data](#2-create-the-database-with-sample-data)
3. [Starting The App](#3-start-the-app)


Web application for browsing board games and reviewing them. Anyone can browse games and read reviews, logged-in users can write their own reviews, curators manage the game catalogue, and admins manage user roles.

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

npm run seed # Uploads demo accounts and demo data / resets everything to initial setup.

npm run init-admin # Assigns the admin role to admin account. 
```


### 3. Start the app

Then open the address Vite prints, usually http://localhost:5173.

The backend runs on http://localhost:3000. The frontend forwards all `/v1/api` requests there, so there's nothing to configure.

## Demo accounts

All demo accounts use the password `password123`.

| Role    | Email            | What they can do                                |
|---------|------------------|-------------------------------------------------|
| Admin   | admin@admin.com  | Everything a curator can, plus change user roles |
| Curator | curator@demo.com | Add, edit and delete games                      |
| User    | user@demo.com    | Write, edit and delete their own reviews        |
