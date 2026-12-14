# Proposal: KAN-3 — Delete Card API and JSON Error Handling

## Why
После перехода на собственный Express-сервер удаление карточек (`DELETE /cards/:id`) и обработка неизвестных маршрутов возвращают HTML-страницу 404 вместо JSON.

## What Changes
- В `server/index.ts` добавлен роут `DELETE /cards/:id` (возвращает `204` при успешном удалении и `404` с JSON `{ error: "..." }`, если карточка не найдена).
- Добавлен обработчик неизвестных маршрутов (`404` + JSON).
- Добавлен финальный error-middleware `(err, req, res, next)` (`500` + JSON).
- Код клиента (`client/`) не изменяется.
