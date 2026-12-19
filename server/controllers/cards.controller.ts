import type { Request, Response } from "express";
import * as cardsService from "../services/cards.service.ts";

export async function getAll(req: Request, res: Response) {
  const hideDone = req.query.hideDone === "true";
  const cards = await cardsService.getAll(hideDone);
  res.json(cards);
}

export async function create(req: Request, res: Response) {
  const { title } = req.body;
  const card = await cardsService.create(title.trim());
  res.status(201).json(card);
}

export async function remove(req: Request, res: Response) {
  const isDeleted = await cardsService.remove(String(req.params.id));

  if (!isDeleted) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.status(204).end();
}
export async function updateDone(req: Request, res: Response) {
  const { isDone } = req.body;
  const updatedCard = await cardsService.updateDone(String(req.params.id), isDone);

  if (!updatedCard) {
    res.status(404).json({ error: "Карточка не найдена" });
    return;
  }

  res.json(updatedCard);
}
