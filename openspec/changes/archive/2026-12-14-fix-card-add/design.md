# Design: Fix card add

## Context

The application is a Kanban-style board built with React (client) and Express (server).
Cards are fetched via `GET /api/cards` and created via `POST /api/cards`. The client
uses TanStack Query (`useQuery` / `useMutation`) for data fetching and mutation.

## Problem analysis

### Missing JSON body parser

`server/index.ts` creates an Express app and mounts `cardsRouter`, but never calls
`app.use(express.json())`. As a result:

1. The browser sends `POST /api/cards` with `Content-Type: application/json` and a
   JSON body `{"title":"...","isDone":false,"isUrgent":false}`.
2. Express does not parse the body; `req.body` remains `undefined`.
3. The `checkCard` middleware checks `if (!req.body.title)` — `!undefined` is `true`.
4. Express returns `400 Bad Request`.
5. The React Query mutation catches the error; `onSuccess` does not fire; the card
   is not added to the UI.

### Duplicate IDs

`server/services/cards.service.ts` creates new cards with a hard-coded `id: "2"`.
Each subsequent card overwrites the previous one in the in-memory array.

## Design decisions

### Where to add `express.json()`

Add it in `server/index.ts` before mounting the router:

```ts
import express from 'express';
import { cardsRouter } from './routes/cards.router.ts';

const app = express();

app.use(express.json());   // <-- added
app.use(cardsRouter);

app.listen(3001, () => {
    console.log('Я работаю');
});
```

This ensures every route handler (including `checkCard` middleware) receives a
properly parsed `req.body`.

### How to generate unique IDs

Replace the hard-coded `id: "2"` with a simple incrementing counter or
`crypto.randomUUID()`. A counter is the minimal change:

```ts
let nextId = 4; // 1, 2, 3 are pre-seeded

export function createCard(title: string) {
    const newCard: Card = {
        id: String(nextId++),
        title,
        isDone: false,
        isUrgent: false,
    };
    cards.push(newCard);
    return newCard;
}
```

## Risks

- **Data loss on restart:** The in-memory store is ephemeral. This is not a new risk;
  it already existed. A persistent store (database) would be a future improvement.
- **ID collision under concurrency:** A simple counter is not safe under concurrent
  requests. For a production app, use `crypto.randomUUID()` or a database auto-increment.
