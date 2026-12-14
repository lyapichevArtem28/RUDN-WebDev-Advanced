# Tasks: Card Counter

## 1. Обновить App.tsx — фильтрация карточек

- [x] 1.1 Импортировать `useBoardFilters` из `store/boardFilters`
- [x] 1.2 Подписать `hideCompleted` через `useBoardFilters((s) => s.hideCompleted)`
- [x] 1.3 Отфильтровать карточки: `const visibleCards = hideCompleted ? cards.filter((c) => !c.isDone) : cards`
- [x] 1.4 Передать в `BoardColumn`: `cards={visibleCards}` и `totalCount={cards.length}`

## 2. Обновить BoardColumn — отображение счётчика

- [x] 2.1 Добавить проп `totalCount: number` в тип Props
- [x] 2.2 В `<h2>` добавить `span` со счётчиком:
  - Если `cards.length !== totalCount` → `{cards.length} из {totalCount}`
  - Иначе → `{totalCount}`
- [x] 2.3 Добавить CSS-класс для счётчика в `BoardColumn.module.css` (margin-left: auto, цвет --text-muted)

## 3. Проверка крайних случаев

- [x] 3.1 При 0 карточках в колонке — счётчик показывает «0»
- [x] 3.2 При активном фильтре и всех выполненных карточках — счётчик показывает «0 из N»
- [x] 3.3 При выключенном фильтре — счётчик показывает только общее число (без «из N»)
- [x] 3.4 При частично скрытых карточках — формат «2 из 3»
