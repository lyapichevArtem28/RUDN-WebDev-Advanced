import type { Card } from "../types/card.ts";

let cards: Card[] = [
    {
        id: '1',
        title: 'Card 1',
        isDone: false,
        isUrgent: false
    },
    {
        id: '2',
        title: 'Card 2',
        isDone: false,
        isUrgent: false
    },
    {
        id: '3',
        title: 'Card 3',
        isDone: false,
        isUrgent: false
    },
];

let nextId = 4;

export function getAllCards() {
    return cards;
}

export function createCard(title: string) {
    const newCard: Card = {
        id: String(nextId++),
        title,
        isDone: false,
        isUrgent: false
    };

    cards.push(newCard);

    return newCard;
}

export function deleteCard(id: string) {
    const newCards = cards.filter(
        card => card.id !== id
    );

    cards = newCards;

    return newCards.length !== cards.length;
}

export function updateCard(id: string, isDone: boolean) {
    const card = cards.find(c => c.id === id);

    if (!card) {
        return null;
    }

    card.isDone = isDone;

    return card;
}

export function updateCardDone(id: string, isDone: boolean) {
    return updateCard(id, isDone);
}