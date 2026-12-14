# Итоговый отчёт по выполненным задачам (Семинар 3)

## 1. Создание сервера на Express (`feature/server-setup`)
- Инициализирован проект в папке `server/` (`package.json` с `"type": "module"` и скриптом `"dev": "node --watch index.ts"`, а также `tsconfig.json`).
- Реализован сервер на Express в `server/index.ts` на порту `3001` с маршрутом `GET /cards`.

## 2. Переключение клиента на реальный API и удаление мока (`feature/real-api`)
- В `server/index.ts` подключён `express.json()` и добавлен маршрут `POST /cards` с валидацией непустого `title` (возвращает `201` с новой карточкой или `400` при ошибке).
- Удалён мок-сервер: удалён файл `client/db.json` и скрипт `"server"` из `client/package.json`.

## 3. Удаление карточек и JSON-обработка ошибок (`feature/delete-card-api`, тикет `KAN-3`)
- Спецификация и задачи оформлены по процессу OpenSpec (`openspec/changes/archive/2026-12-14-delete-card-api`).
- В `server/index.ts` добавлен маршрут `DELETE /cards/:id` (возвращает `204` при успешном удалении или `404` с JSON `{ "error": "..." }`, если карточка не найдена).
- Добавлен обработчик неизвестных маршрутов (`404` + JSON) и error-middleware `(err, req, res, next)` (`500` + JSON).
- Код клиента в папке `client/` не изменялся.
