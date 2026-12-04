# Smart Campus Room Availability Checker

Course project for AI-Driven Software Engineering (KBTU). It checks whether one fictional room (Room 204, Main Building) is free for a requested time slot.

All data is fictional. No login, no database, no API keys.

## Rules (acceptance criteria)

| ID | Rule |
|----|------|
| AC1 | Start time is in the future |
| AC2 | Duration is > 0 and ≤ 120 minutes |
| AC3 | Overlapping bookings are unavailable (touching slots are allowed) |
| AC4 | A blocked room is unavailable |
| AC5 | The result is clear; existing bookings are never changed |
| AC6 | Invalid inputs show understandable feedback |

## Project structure

```
src/data.ts          fictional room and bookings (frozen)
src/availability.ts  rule engine, single source of truth for decisions
src/validation.ts    input validation and messages (AC1, AC2, AC6)
src/checkRoom.ts     validation + rule engine + user message
src/main.ts          browser UI
tests/               Vitest unit tests
```

## Setup

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # open the local URL that Vite prints
```

## Tests

```bash
npm test           # unit tests (Vitest)
npm run typecheck  # TypeScript check
npm run build      # production build into dist/
```

## Workflow

1. Open an issue with the current behaviour, expected behaviour and acceptance criteria.
2. Create a branch from `main` (for example `fix/duration-feedback`). Do not push to `main` directly.
3. Commit with a message that references the issue (`Fixes #1`).
4. Open a pull request, attach test evidence and request a review from a teammate.
5. Merge only after the tests pass and a human reviewer approves.
