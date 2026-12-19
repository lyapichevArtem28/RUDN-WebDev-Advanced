import { pool } from "../db/pool.ts";
import type { Card } from "../types/card.ts";

// Вспомогательная функция превращает строку из БД (snake_case: is_done)
// в объект Card для нашего кода (camelCase: isDone)
function toCard(row: any): Card {
  return {
    id: String(row.id),
    title: row.title,
    isDone: row.is_done,
    isUrgent: row.is_urgent,
  };
}

export async function findAll(hideDone = false): Promise<Card[]> {
  if (hideDone) {
    const result = await pool.query(
      `SELECT id, title, is_done, is_urgent
         FROM cards
        WHERE is_done = $1
        ORDER BY id`,
      [false],
    );
    return result.rows.map(toCard);
  }

  const result = await pool.query(
    `SELECT id, title, is_done, is_urgent
       FROM cards
      ORDER BY id`,
  );
  return result.rows.map(toCard);
}


export async function insert(title: string): Promise<Card> {
  const result = await pool.query(
    `INSERT INTO cards (title, owner_id)
     VALUES ($1, (SELECT id FROM users WHERE email = 'anna@example.com'))
     RETURNING id, title, is_done, is_urgent`,
    [title],
  );
  return toCard(result.rows[0]);
}

export async function updateDone(id: string, isDone: boolean): Promise<Card | null> {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }

  const result = await pool.query(
    `UPDATE cards
        SET is_done = $2
      WHERE id = $1
     RETURNING id, title, is_done, is_urgent`,
    [numericId, isDone],
  );

  if (result.rowCount === 0) {
    return null;
  }

  return toCard(result.rows[0]);
}

export async function deleteById(id: string): Promise<boolean> {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return false;
  }

  const result = await pool.query(
    `DELETE FROM cards WHERE id = $1`,
    [numericId],
  );

  return (result.rowCount ?? 0) > 0;
}
