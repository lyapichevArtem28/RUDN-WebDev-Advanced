import type { Card } from "../../types/card";
import { BoardCard } from "../BoardCard/BoardCard";
import styles from "./BoardColumn.module.css";

type Props = {
  cards: Card[];
  totalCount: number;
  onToggleCardDone: (id: string, isDone: boolean) => void;
};

export function BoardColumn({ cards, totalCount, onToggleCardDone }: Props) {
  const visibleCount = cards.length;
  const showCounter = visibleCount !== totalCount;

  return (
    <section className={styles.column}>
      <h2 className={styles.title}>
        К выполнению
        {showCounter ? (
          <span className={styles.counter}>
            {visibleCount} из {totalCount}
          </span>
        ) : (
          <span className={styles.counter}>{totalCount}</span>
        )}
      </h2>
      <div className={styles.cards}>
        {cards.map((card) => (
          <BoardCard
            key={card.id}
            title={card.title}
            isDone={card.isDone}
            onToggleDone={(isDone) => onToggleCardDone(card.id, isDone)}
          />
        ))}
      </div>
    </section>
  );
}
