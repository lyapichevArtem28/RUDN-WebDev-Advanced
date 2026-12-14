import { useQuery } from "@tanstack/react-query";
import { fetchCards } from "./api/cards";
import { useBoardFilters } from "./store/boardFilters";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import styles from "./App.module.css";

function App() {
  const { data: cards = [], isLoading } = useQuery({
    queryKey: ["cards"],
    queryFn: fetchCards,
  });

  const hideCompleted = useBoardFilters((s) => s.hideCompleted);
  const visibleCards = hideCompleted ? cards.filter((c) => !c.isDone) : cards;

  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          {isLoading ? (
            <div>Загрузка...</div>
          ) : (
            <BoardColumn cards={visibleCards} totalCount={cards.length} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
