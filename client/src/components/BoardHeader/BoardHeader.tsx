import { useBoardFilters } from "../../store/boardFilters";
import styles from "./BoardHeader.module.css";

type BoardHeaderProps = {
  count?: number;
  totalCount?: number;
};

export function BoardHeader({ count, totalCount }: BoardHeaderProps) {
  const hideCompleted = useBoardFilters((s) => s.hideCompleted);
  const toggleHideCompleted = useBoardFilters((s) => s.toggleHideCompleted);

  const showCounter = totalCount !== undefined && count !== undefined && count !== totalCount;

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>
        Канбан-доска
        {showCounter ? (
          <span className={styles.counter}>
            {count} из {totalCount}
          </span>
        ) : (
          count !== undefined && (
            <span className={styles.counter}>{count}</span>
          )
        )}
      </h1>
      <div className={styles.controls}>
        <button
          className={`${styles.button} ${hideCompleted ? styles.buttonActive : ""}`}
          type="button"
          onClick={toggleHideCompleted}
        >
          {hideCompleted ? "Показать выполненные" : "Скрыть выполненные"}
        </button>
      </div>
    </header>
  );
}
