import express from "express";
import * as cardsService from "./services/cards.service.ts";

const app = express();

app.use(express.json());
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/cards", async (req, res) => {
  const cards = await cardsService.getAll();
  res.json(cards);
});

app.post("/cards", async (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || !title.trim()) {
    res.status(400).json({ error: "title обязателен и не может быть пустым" });
    return;
  }

  const newCard = await cardsService.create(title.trim());
  res.status(201).json(newCard);
});

app.delete("/cards/:id", async (req, res) => {
  const isDeleted = await cardsService.remove(req.params.id);

  if (!isDeleted) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.status(204).end();
});

app.listen(3001, () => {
  console.log("Сервер запущен: http://localhost:3001");
});
