import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCardDone } from "../../api/cards";
import styles from "./BoardCard.module.css";

type BoardCardProps = {
  id: string;
  title: string;
  isDone: boolean;
};

export function BoardCard({ id, title, isDone }: BoardCardProps) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (nextIsDone: boolean) => updateCardDone(id, nextIsDone),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

  return (
    <div
      className={styles.card}
      onClick={() => !mutation.isPending && mutation.mutate(!isDone)}
      style={{ cursor: "pointer" }}
    >
      <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
        <input
          type="checkbox"
          checked={isDone}
          disabled={mutation.isPending}
          onChange={() => {}}
        />
        <span style={{ textDecoration: isDone ? "line-through" : "none", opacity: isDone ? 0.6 : 1 }}>
          {title}
        </span>
      </label>
    </div>
  );
}
