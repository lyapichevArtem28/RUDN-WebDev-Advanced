# Design: KAN-4 — Отметка карточки как выполненной

## Архитектурные решения
1. **Выбор HTTP-метода `PATCH` вместо `PUT`:**
   Меняется только одно поле ресурса (`isDone`), остальные поля (`title`, `isUrgent`) не передаются и не перезаписываются. Согласно семантике REST, для частичного обновления ресурса используется `PATCH /cards/:id`.
2. **Слоистая архитектура сервера:**
   - Валидация `typeof isDone === "boolean"` вынесена в middleware `checkCardDone`.
   - Логика поиска и обновления поля `isDone` изолирована в методе `updateDone(id, isDone)` сервиса `cards.service.ts` без привязки к HTTP.
   - Обработка HTTP-статусов (`200`, `404`) выполняется в `cards.controller.ts`.
3. **Клиентская синхронизация:**
   - В `client/src/api/cards.ts` добавлена функция `updateCardDone(id, isDone)`.
   - В `App.tsx` используется `useMutation` из `@tanstack/react-query` с инвалидацией ключа `["cards"]` после ответа сервера.
