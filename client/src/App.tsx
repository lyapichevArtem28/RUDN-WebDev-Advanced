import { useQuery } from "@tanstack/react-query";
import { fetchCards } from "./api/cards";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import { useBoardFilters } from "./store/boardFilters";
import styles from "./App.module.css";

function App() {
  const hideCompleted = useBoardFilters((state) => state.hideCompleted);

  const { data: cards = [], isLoading } = useQuery({
    queryKey: ["cards"],
    queryFn: fetchCards,
  });

  const todoCards = cards.filter((card) => !card.isDone);
  const doneCards = cards.filter((card) => card.isDone);

  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          {isLoading ? (
            <div>Загрузка...</div>
          ) : (
            <>
              <BoardColumn title="Квыполнению" cards={todoCards} />
              {!hideCompleted && (
                <BoardColumn title="Выполнено" cards={doneCards} />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
