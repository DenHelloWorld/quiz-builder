# Quiz Builder

A full-stack quiz builder: create quizzes with multiple question types, view all
quizzes in a dashboard, and view any single quiz in detail.

- **Backend**: NestJS, TypeScript, Prisma 7, SQLite
- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, React Hook Form, Zod

## Prerequisites

- Node.js 20 or newer (developed and tested on Node 24)
- npm (comes with Node)

## 1. Backend setup

```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev
npx prisma generate
npm run start:dev
```

- `cp .env.example .env` creates `backend/.env` with:
  - `DATABASE_URL="file:./dev.db"` — SQLite database file, created automatically by the
    migration step below
  - `FRONTEND_URL="http://localhost:3001"` — used for CORS, must match wherever the frontend
    actually runs
- `npx prisma migrate dev` applies the existing migrations in `prisma/migrations/` and
  creates `backend/dev.db`. Safe to re-run; it's a no-op if the database is already up to date.
- `npx prisma generate` regenerates the Prisma Client. **Don't skip this even though
  `migrate dev` normally triggers it automatically** — on a fresh `npm install`, npm's
  script-allowlisting can block Prisma's install-time generation step, and the backend won't
  compile at all without this (`Module '"@prisma/client"' has no exported member ...`
  errors). Safe to re-run any time; if it printed "Generated Prisma Client" you're fine.
- Optional: `npm run db:seed` inserts one sample quiz ("General Knowledge", one question of
  each type) directly into the database, if you'd rather not create one through the UI.
- `npm run start:dev` starts the API on **http://localhost:3000** (watch mode). First start
  can take 15–20 seconds to compile — if a request seems to hang, give it a moment.

The backend must be running before starting the frontend, since the frontend fetches data
from it directly (no mock data, no build-time fallback).

## 2. Frontend setup

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

- `.env.local` sets `NEXT_PUBLIC_API_URL=http://localhost:3000` — the backend's address.
- `npm run dev` starts the frontend on **http://localhost:3001**.

Open **http://localhost:3001** in a browser. `/` redirects to `/quizzes`.

## Creating a sample quiz

Already ran `npm run db:seed`? Skip this — a quiz is already there. Otherwise, through the UI:

1. Go to **http://localhost:3001/create** (or click "Create Quiz" in the header)
2. Enter a title, e.g. "General Knowledge"
3. Add a question, pick a type:
   - **True / False** — enter the question text, select the correct answer
   - **Short answer** — enter the question text and the correct answer text
   - **Multiple choice** — enter the question text, add 2+ options, check the correct one(s)
4. Use "Add question" to add more, "Create quiz" to submit
5. You'll land on the quiz's detail page; go back to **My Quizzes** to see it listed, open it,
   or delete it

## Project structure

```
quiz-builder/
├── backend/    # NestJS API (Prisma + SQLite)
│   ├── src/
│   └── prisma/
├── frontend/   # Next.js app
│   └── src/
│       ├── app/                    # routes: /, /create, /quizzes, /quizzes/[id]
│       ├── components/             # shared, cross-feature UI (shadcn primitives, Header)
│       └── features/quizzes/       # api client, Zod schemas, quiz-specific components
└── README.md
```

## Scripts

| Command                 | Backend                    | Frontend                     |
| ------------------------ | --------------------------- | ------------------------------ |
| Dev server               | `npm run start:dev`         | `npm run dev`                  |
| Lint                      | `npm run lint`               | `npm run lint`                  |
| Format                    | `npm run format`             | `npm run format`                 |
| Format check              | —                            | `npm run format:check`           |

## AI usage disclosure

This project was built with Claude Code as a pair-programming assistant throughout:
scaffolding both apps, implementing the API and UI, and iterating on styling/UX.

What was manually verified rather than taken on faith:

- Every backend endpoint was curl-tested by hand (all 3 question types, list, get-by-id,
  delete, validation errors, not-found responses) before the frontend was built against it
- Every UI feature was clicked through in a real browser (all 3 pages, all question types,
  add/remove questions and options, delete confirmation, empty states, dark/light theme,
  mobile viewport)
- Multiple code-review passes were run against the diff at each step; findings (e.g. a
  checkbox-selection bug keyed by option text instead of index) were fixed and re-verified
- Data was checked directly in the SQLite database, not just inferred from the UI

The codebase, decisions, and trade-offs above reflect my own review and judgment, not an
unexamined AI output.
