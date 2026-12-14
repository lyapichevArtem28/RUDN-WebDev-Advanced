# spec: card-counter

## ADDED Requirements

### Requirement 1

**SHOULD** отображать в заголовке колонки счётчик карточек в формате «X из Y», где X — количество карточек, видимых после применения фильтра, Y — общее число карточек в колонке.

#### Scenario: no filter active

- **GIVEN** в колонке 3 карточки, ни одна не выполнена
- **WHEN** фильтр «Скрыть выполненные» не активен
- **THEN** в заголовке колонки отображается «3»

#### Scenario: some cards completed, filter inactive

- **GIVEN** в колонке 3 карточки, из них 2 выполнены
- **WHEN** фильтр «Скрыть выполненные» не активен
- **THEN** в заголовке колонки отображается «3»

#### Scenario: some cards completed, filter active

- **GIVEN** в колонке 3 карточки, из них 2 выполнены
- **WHEN** фильтр «Скрыть выполненные» активен
- **THEN** в заголовке колонки отображается «1 из 3»

#### Scenario: all cards completed, filter active

- **GIVEN** в колонке 3 карточки, все выполнены
- **WHEN** фильтр «Скрыть выполненные» активен
- **THEN** в заголовке колонки отображается «0 из 3»

### Requirement 2

**MUST** хранить состояние фильтра «Скрыть выполненные» в глобальном стейт-менеджере (Zustand), доступном из `BoardColumn` и `BoardHeader`.

#### Scenario: filter toggle

- **GIVEN** фильтр «Скрыть выполненные» выключен
- **WHEN** пользователь нажимает кнопку переключения в `BoardHeader`
- **THEN** значение фильтра меняется на `true`, и `BoardColumn` пересчитывает счётчик

### Requirement 3

**MUST** фильтровать карточки на уровне `App.tsx`, передавая в `BoardColumn` уже отфильтрованный массив.

#### Scenario: filtered cards passed to column

- **GIVEN** фильтр «Скрыть выполненные» активен
- **WHEN** `App.tsx` рендерит `BoardColumn`
- **THEN** в `BoardColumn.cards` попадают только карточки с `isDone === false`
