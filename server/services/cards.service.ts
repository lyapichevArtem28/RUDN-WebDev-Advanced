import type { Card } from "../types/card.ts";

const cards: Card[] = [
  { id: "1", title: "Спроектировать структуру доски", isDone: true, isUrgent: false },
  { id: "2", title: "Подключить доску к серверу", isDone: false, isUrgent: true },
  { id: "3", title: "Добавить фильтр выполненных карточек", isDone: false, isUrgent: false },
];

export async function getAll(hideDone = false): Promise<Card[]> {
  return cardsRepository.findAll(hideDone);
}

export async function create(title: string): Promise<Card> {
  const newCard: Card = {
    id: String(Date.now()),
    title,
    isDone: false,
    isUrgent: false,
  };
  cards.push(newCard);
  return newCard;
}

export async function remove(id: string): Promise<boolean> {
  const index = cards.findIndex((card) => card.id === id);

  if (index === -1) {
    return false;
  }

  cards.splice(index, 1);
  return true;
}
export async function updateDone(id: string, isDone: boolean): Promise<Card | null> {
  const card = cards.find((item) => item.id === id);

  if (!card) {
    return null;
  }

  card.isDone = isDone;
  return card;
}
