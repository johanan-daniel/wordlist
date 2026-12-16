# Phase 1: Foundation

_Last updated: 2026-12-16. See [plan.md](plan.md) for the full design._

**(C)** marks tasks that could go to Claude. Everything else is by hand.

## 1. Prep

- [x] Write the project plan
- [x] Add `.gitignore`
- [x] Commit and push both
- [x] Install fnm
- [x] Install Node 26 and make it the default
- [x] Remove Homebrew's Node 23
- [x] Install pnpm
- [x] Add `.nvmrc` containing `26`

## 2. Project setup

- [x] Create `package.json`, with `packageManager` set to the pnpm version **(C)**
- [x] Set up Vite + React **(C)**
- [x] Set up Tailwind CSS **(C)**
- [x] Set up the Hono Worker and `wrangler.jsonc` **(C)**
- [x] Add separate TypeScript configs for client and server **(C)**
- [x] Add linting, including the rule that stops `client` and `server` importing from each other **(C)**
- [x] Set up Vitest **(C)**
- [x] Check that the frontend and API both run locally

## 3. Database

- [ ] Write the six tables in `src/server/db/schema.ts`
- [ ] Add the constraints:
  - [ ] `words.word` is unique
  - [ ] `users.email` is unique
  - [ ] `list_definitions` has a composite primary key on `(list_id, definition_id)`
  - [ ] Each user has only one default list (partial unique index)
- [ ] Generate the first migration
- [ ] Apply it to the local D1 database

## 4. Login and first route

- [ ] Verify the Access token's signature, issuer and audience in `src/server/auth.ts`
- [ ] Find or create the user by email
- [ ] Create the "My Words" list when a user is first created
- [ ] Add the fake user for local development
- [ ] Make sure the fake user can't work in the deployed app
- [ ] Build `GET /api/lists`
- [ ] Test that it returns the user's lists
- [ ] Test that a missing or invalid token is rejected

## 5. First milestone (pulled forward from Phase 2)

Build this locally before deploying, so schema problems show up before there's a production database to migrate.

- [ ] Search for a word
- [ ] Pick a definition
- [ ] Save it to "My Words"

## 6. Deployment

- [ ] Create a Cloudflare account
- [ ] Create the production D1 database and add its ID to `wrangler.jsonc`
- [ ] Set up the Cloudflare Access policy
- [ ] Add the Cloudflare API token and account ID as GitHub secrets
- [ ] Write the GitHub Actions workflow to test, migrate and deploy on push to `main` **(C)**

## Done when

- [ ] You can log in at the deployed URL
- [ ] `/api/lists` returns "My Words" from the production database
- [ ] A push to `main` deploys automatically
