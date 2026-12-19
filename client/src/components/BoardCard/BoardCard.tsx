import styles from "./BoardCard.module.css";

type BoardCardProps = {
  title: string;
  isDone: boolean;
  onToggleDone: (isDone: boolean) => void;
};

export function BoardCard({ title, isDone, onToggleDone }: BoardCardProps) {
  return (
    <div className={`${styles.card} ${isDone ? styles.isDone : ""}`}>
      <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
        <input
          type="checkbox"
          checked={isDone}
          onChange={(e) => onToggleDone(e.target.checked)}
        />
        <span>{title}</span>
      </label>
    </div>
  );
}
