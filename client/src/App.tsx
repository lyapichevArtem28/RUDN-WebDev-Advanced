import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchCards, updateCardDone } from "./api/cards";
import { useBoardFilters } from "./store/boardFilters";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import styles from "./App.module.css";

function App() {
  const queryClient = useQueryClient();

  const { data: cards = [], isLoading } = useQuery({
    queryKey: ["cards"],
    queryFn: fetchCards,
  });

  const toggleDoneMutation = useMutation({
    mutationFn: ({ id, isDone }: { id: string; isDone: boolean }) =>
      updateCardDone(id, isDone),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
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
            <BoardColumn
              cards={visibleCards}
              totalCount={cards.length}
              onToggleCardDone={(id, isDone) =>
                toggleDoneMutation.mutate({ id, isDone })
              }
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
