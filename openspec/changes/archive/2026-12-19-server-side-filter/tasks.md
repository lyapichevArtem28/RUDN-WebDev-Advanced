# Tasks: KAN-5

- [x] Добавить middleware валидации query-параметра `server/middlewares/validateCardsQuery.ts`
- [x] Подключить `validateCardsQuery` на `GET /` в `server/routes/cards.router.ts`
- [x] Обновить `getAll` в `server/controllers/cards.controller.ts` и `server/services/cards.service.ts` для передачи `hideDone?: boolean`
- [x] Добавить условие `WHERE is_done = $1` при `hideDone === true` в `server/repositories/cards.repository.ts`
- [x] Обновить `client/src/api/cards.ts` и `client/src/App.tsx` (передача `hideDone` в запрос и `queryKey`, удаление фильтрации на клиенте)
- [x] Проверить все 7 критериев приёмки в браузере и через `curl`
