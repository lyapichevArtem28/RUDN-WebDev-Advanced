# Tasks: Fix card add

## 1. Add `express.json()` middleware to the server

- [x] 1.1 Open `server/index.ts`.
- [x] 1.2 Add `app.use(express.json());` before `app.use(cardsRouter);`.
- [x] 1.3 Verify that `import express from 'express';` is present (it already is).

**Before:**

```ts
import express from 'express';
import { cardsRouter } from './routes/cards.router.ts';
const app = express();

app.use(cardsRouter);
```

**After:**

```ts
import express from 'express';
import { cardsRouter } from './routes/cards.router.ts';
const app = express();

app.use(express.json());
app.use(cardsRouter);
```

## 2. Fix unique ID generation for new cards

- [x] 2.1 Open `server/services/cards.service.ts`.
- [x] 2.2 Add a counter variable `let nextId = 4;` after the pre-seeded `cards` array.
- [x] 2.3 Replace hard-coded `id: "2"` in `createCard` with `id: String(nextId++)`.

**Before:**

```ts
export function createCard(title: string) {
    const newCard: Card = {
        id: "2",
        title: title,
        isDone: false,
        isUrgent: false
    };
    cards.push(newCard);
    return newCard;
}
```

**After:**

```ts
let nextId = 4;

export function createCard(title: string) {
    const newCard: Card = {
        id: String(nextId++),
        title,
        isDone: false,
        isUrgent: false
    };
    cards.push(newCard);
    return newCard;
}
```

## 3. Verify the fix

- [ ] 3.1 Start the server (`npm run dev` or equivalent in `server/`).
- [ ] 3.2 Open the board in the browser.
- [ ] 3.3 Enter a card title and click "Добавить" — the card must be created on the
        first attempt without errors.
- [ ] 3.4 Add a second card — it must receive a different ID (no overwrites).
