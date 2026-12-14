# Design: Delete Card API & Error Middleware

В `server/index.ts` после `POST /cards` регистрируется `app.delete("/cards/:id", ...)`, затем catch-all middleware `app.use((req, res) => ...)` для 404 JSON и в самом конце error-middleware `app.use((err, req, res, next) => ...)` для 500 JSON.
