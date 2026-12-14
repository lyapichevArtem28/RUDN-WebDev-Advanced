import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import type { Card } from "./types/card";
import styles from "./App.module.css";

const INITIAL_CARDS: Card[] = [
  { id: "1", title: "Спроектировать структуру доски", isDone: true },
  { id: "2", title: "Сверстать карточки задач", isDone: false },
  { id: "3", title: "Настроить фильтрацию", isDone: false },
];

function App() {
  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          <BoardColumn cards={INITIAL_CARDS} />
        </div>
      </main>
    </div>
  );
}

export default App;
