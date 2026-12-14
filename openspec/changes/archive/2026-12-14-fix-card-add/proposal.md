# Change: Fix card add — first attempt fails

## Problem

When a board is opened, the first attempt to add a card via `NewCardForm` always fails
(POST /api/cards returns 400 Bad Request). The second attempt succeeds.

## Root cause

The Express server (`server/index.ts`) never calls `express.json()`, so `req.body` is
`undefined` on every POST request. The middleware `checkCard` checks `req.body.title`,
which evaluates to `!undefined === true` and returns 400.

After the first failed attempt, the form input is cleared by `onSuccess` (which does
not fire on error), but the user can type again and retry. On the second attempt the
request may succeed due to browser-level caching or a race condition in the fetch
layer — however, the fundamental issue is the missing JSON body parser.

## Secondary issue

`server/services/cards.service.ts` hard-codes `id: "2"` for every new card, which
produces duplicate IDs and overwrites previous entries in the in-memory store.

## Solution

1. Add `express.json()` middleware to the server before any routes that accept POST
   requests.
2. Generate unique IDs for new cards (e.g. using `crypto.randomUUID()` or an
   incrementing counter).

## Files affected

- `server/index.ts` — add `app.use(express.json())`
- `server/services/cards.service.ts` — fix ID generation
