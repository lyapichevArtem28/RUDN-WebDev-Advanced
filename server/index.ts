import express from "express";
import { cardsRouter } from "./routes/cards.router.ts";

const app = express();

app.use(express.json());
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use("/cards", cardsRouter);

app.use((req, res) => {
  res.status(404).json({ error: `Не найден маршрут: ${req.method} ${req.url}` });
});

app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
});

app.listen(3001, () => {
  console.log("Сервер запущен: http://localhost:3001");
});
