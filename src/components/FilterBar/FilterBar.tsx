import { useTaskStore } from "../../store/taskStore";
import type { StatusFilter, PriorityFilter, SortField } from "../../types/task";

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
];

const PRIORITY_OPTIONS: { value: PriorityFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
];

const SORT_OPTIONS: { value: SortField; label: string }[] = [
  { value: "createdAt", label: "Created Date" },
  { value: "dueDate", label: "Due Date" },
  { value: "priority", label: "Priority" },
];

export default function FilterBar() {
  const filter = useTaskStore((s) => s.filter);
  const priorityFilter = useTaskStore((s) => s.priorityFilter);
  const sortBy = useTaskStore((s) => s.sortBy);
  const setFilter = useTaskStore((s) => s.setFilter);
  const setPriorityFilter = useTaskStore((s) => s.setPriorityFilter);
  const setSortBy = useTaskStore((s) => s.setSortBy);

  return (
    <div className="mb-4 flex flex-wrap items-center gap-3">
      <div className="flex gap-1" role="tablist" aria-label="Filter by status">
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            role="tab"
            aria-selected={filter === opt.value}
            onClick={() => setFilter(opt.value)}
            className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${
              filter === opt.value
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <div className="flex gap-1" role="tablist" aria-label="Filter by priority">
        {PRIORITY_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            role="tab"
            aria-selected={priorityFilter === opt.value}
            onClick={() => setPriorityFilter(opt.value)}
            className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${
              priorityFilter === opt.value
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value as SortField)}
        className="ml-auto rounded-md border border-gray-300 bg-white px-3 py-1 text-sm"
        aria-label="Sort tasks by"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
