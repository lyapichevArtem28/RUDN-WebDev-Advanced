import type { Card } from "../../types/card";
import { BoardCard } from "../BoardCard/BoardCard";
import styles from "./BoardColumn.module.css";

type Props = {
  title: string;
  cards: Card[];
};

export function BoardColumn({ title, cards }: Props) {
  return (
    <section className={styles.column}>
      <h2 className={styles.title}>
        {title} <span style={{ opacity: 0.6, marginLeft: "6px" }}>{cards.length}</span>
      </h2>
      <div className={styles.cards}>
        {cards.map((card) => (
          <BoardCard
            key={card.id}
            id={card.id}
            title={card.title}
            isDone={card.isDone}
          />
        ))}
      </div>
    </section>
  );
}
