## ADDED Requirements

### REQ-001: Express JSON body parser must be active

The Express application MUST include `express.json()` middleware before any route
handlers that read `req.body` from POST/PUT/PATCH requests.

**Rationale:** Without `express.json()`, `req.body` is `undefined` and middleware
such as `checkCard` cannot validate incoming payloads. This causes POST /api/cards
to return 400 Bad Request, preventing card creation.

### REQ-002: New card IDs must be unique

Every call to `createCard` MUST produce a card with a unique `id` value that does
not collide with existing cards in the store.

**Rationale:** The current implementation hard-codes `id: "2"` for every new card,
which overwrites previously created cards in the in-memory array.
