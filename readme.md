# Stocks Preview

Simple self-hosted app for keeping track of the products in your stock. Items are grouped into categories, and the ones running low are highlighted.

## Demo
Try it out [here!](https://stock-previews-demo.netlify.app/)
The demo backend runs on a free plan, so the first load after a break can take up to a minute.

## Tech stack
React, Vite, Express, Prisma, PostgreSQL, Docker

## Getting started

Make sure you have `git` and `docker` (with Docker Compose) installed.

Clone the repo and create the config file:
```
$ git clone https://github.com/jasiu25/stocks-preview && cd stocks-preview
$ cp .env.example .env
```
Change the database username, password and url credentials in `.env` if you want to.

Start the app:
```
$ docker compose up
```
Database migrations run automatically on the first start.

The app is now available at http://localhost:5173 (API on http://localhost:3000).

### Demo data (optional)
To fill an empty database with example products, run this once the app is up:
```
$ docker compose exec -T db sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"' < seed.sql
```

### Stopping
```
$ docker compose down        # stop, keep the data
$ docker compose down -v     # stop and delete the database
```

## Notes
This setup runs the app in development mode. The app has no authentication, so don't expose it to the internet as it is.

## Running the tests
 Create `server/.env.test` (change the db that you use, everything else can stay the same), start the database, run `npm test` in `server` directory

## AI usage
I've used Claude to help me solve some issues (mostly with deploy ;-;).
