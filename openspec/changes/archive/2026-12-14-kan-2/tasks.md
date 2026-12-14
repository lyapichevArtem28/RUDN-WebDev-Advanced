# Tasks: KAN-2 — Статус карточки и двухколоночная доска

## 1. Сервер: обновление статуса карточки

- [ ] 1.1 Добавить функцию `updateCard(id: string, updates: Partial<Card>): boolean` в `server/services/cards.service.ts`
- [ ] 1.2 Добавить обработчик `patch` в `server/controllers/cards.controller.ts` — принимает `{ id, isDone }`, вызывает `updateCard`, возвращает 200 или 404
- [ ] 1.3 Обновить `server/middlewares/checkCard.ts` — для `req.method === 'PATCH'` допускать тело с `isDone` без `title`, возвращать 400 если нет `id`
- [ ] 1.4 Добавить маршрут `PATCH /cards` в `server/routes/cards.router.ts`

## 2. Клиент: API для обновления карточки

- [ ] 2.1 Добавить функцию `updateCard(id: string, isDone: boolean): Promise<Card>` в `client/src/api/cards.ts`
- [ ] 2.2 Добавить `useMutation` в `BoardCard` для вызова `updateCard` с `onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cards"] })`

## 3. Клиент: интерактивная карточка

- [ ] 3.1 Добавить проп `id: string` и `onToggle: (id: string) => void` в тип `BoardCardProps`
- [ ] 3.2 Добавить `<input type="checkbox" checked={isDone} onChange={(e) => { e.stopPropagation(); onToggle(id); }} />` в `BoardCard`
- [ ] 3.3 Добавить `onClick={() => onToggle(id)}` на `<div className={styles.card}>`
- [ ] 3.4 Добавить CSS-стили для чекбокса в `BoardCard.module.css` (отступ, вертикальное выравнивание)

## 4. Клиент: двухколоночная доска

- [ ] 4.1 Добавить проп `title: string` в тип Props `BoardColumn`
- [ ] 4.2 Заменить статический заголовок «К выполнению» на `{title}` в `BoardColumn`
- [ ] 4.3 В `App.tsx` разделить карточки на `activeCards` (`isDone === false`) и `completedCards` (`isDone === true`)
- [ ] 4.4 В `App.tsx` рендерить два `<BoardColumn>`: «К выполнению» и «Выполнено»
- [ ] 4.5 Колонку «Выполнено» рендерить условно: `{!hideCompleted && <BoardColumn ... />}`
- [ ] 4.6 Добавить CSS-стили для двух колонок в `App.module.css` (`display: flex; gap: ...`)

## 5. Проверка крайних случаев

- [ ] 5.1 При клике на карточку с `isDone: false` — карточка перемещается в «Выполнено»
- [ ] 5.2 При клике на карточку с `isDone: true` — карточка перемещается в «К выполнению»
- [ ] 5.3 При клике на чекбокс — то же поведение, клик не всплывает до `<div>`
- [ ] 5.4 При активном фильтре «Скрыть выполненные» — колонка «Выполнено» скрыта
- [ ] 5.5 При выключенном фильтре — обе колонки отображаются с корректными счётчиками
- [ ] 5.6 При пустой колонке — счётчик показывает «0»
- [ ] 5.7 При ошибке сервера при PATCH — карточка остаётся в текущей колонке
