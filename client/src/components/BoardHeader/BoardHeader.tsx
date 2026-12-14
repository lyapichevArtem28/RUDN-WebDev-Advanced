import { useBoardFilters } from "../../store/boardFilters";
import styles from "./BoardHeader.module.css";

export function BoardHeader() {
  const hideCompleted = useBoardFilters((s) => s.hideCompleted);
  const toggleHideCompleted = useBoardFilters((s) => s.toggleHideCompleted);

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Канбан-доска</h1>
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
