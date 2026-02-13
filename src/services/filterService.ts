import type {
  Task,
  StatusFilter,
  PriorityFilter,
  SortField,
} from "../types/task";
import { PRIORITY_ORDER } from "../utils/constants";

export function filterByStatus(tasks: Task[], filter: StatusFilter): Task[] {
  if (filter === "all") return tasks;
  return tasks.filter((t) => t.status === filter);
}

export function filterByPriority(
  tasks: Task[],
  filter: PriorityFilter,
): Task[] {
  if (filter === "all") return tasks;
  return tasks.filter((t) => t.priority === filter);
}

export function searchByTitle(tasks: Task[], query: string): Task[] {
  const trimmed = query.trim().toLowerCase();
  if (trimmed === "") return tasks;
  return tasks.filter((t) => t.title.toLowerCase().includes(trimmed));
}

export function sortTasks(tasks: Task[], sortBy: SortField): Task[] {
  const sorted = [...tasks];
  sorted.sort((a, b) => {
    switch (sortBy) {
      case "createdAt":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "dueDate": {
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
      case "priority":
        return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      default:
        return 0;
    }
  });
  return sorted;
}
