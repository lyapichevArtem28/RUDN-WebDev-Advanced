# Tasks: KAN-5

- [ ] Добавить middleware валидации query-параметра `server/middlewares/validateCardsQuery.ts`
- [ ] Подключить `validateCardsQuery` на `GET /` в `server/routes/cards.router.ts`
- [ ] Обновить `getAll` в `server/controllers/cards.controller.ts` и `server/services/cards.service.ts` для передачи `hideDone?: boolean`
- [ ] Добавить условие `WHERE is_done = $1` при `hideDone === true` в `server/repositories/cards.repository.ts`
- [ ] Обновить `client/src/api/cards.ts` и `client/src/App.tsx` (передача `hideDone` в запрос и `queryKey`, удаление фильтрации на клиенте)
- [ ] Проверить все 7 критериев приёмки в браузере и через `curl`
