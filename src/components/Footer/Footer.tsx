import { useTaskStore, selectPendingCount, selectTotalCount } from "../../store/taskStore";
import Button from "../shared/Button";

export default function Footer() {
  const pendingCount = useTaskStore(selectPendingCount);
  const totalCount = useTaskStore(selectTotalCount);
  const markAllComplete = useTaskStore((s) => s.markAllComplete);
  const clearCompleted = useTaskStore((s) => s.clearCompleted);
  const hasCompleted = totalCount - pendingCount > 0;

  if (totalCount === 0) return null;

  return (
    <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 pt-4">
      <p className="text-sm text-gray-600">
        {pendingCount} of {totalCount} tasks remaining
      </p>
      <div className="flex gap-2">
        <Button
          variant="ghost"
          onClick={markAllComplete}
          disabled={pendingCount === 0}
        >
          Mark all complete
        </Button>
        <Button
          variant="ghost"
          onClick={clearCompleted}
          disabled={!hasCompleted}
        >
          Clear completed
        </Button>
      </div>
    </footer>
  );
}
