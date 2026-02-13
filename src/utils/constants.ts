import type { TaskPriority, SortField, StatusFilter } from "../types/task";

export const STORAGE_KEY = "todolist-tasks";

export const PRIORITY_COLORS: Record<TaskPriority, string> = {
  low: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-red-100 text-red-800",
};

export const PRIORITY_ORDER: Record<TaskPriority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export const DEFAULT_PRIORITY: TaskPriority = "medium";
export const DEFAULT_SORT: SortField = "createdAt";
export const DEFAULT_FILTER: StatusFilter = "all";

export const MAX_TITLE_LENGTH = 150;
export const MAX_DESCRIPTION_LENGTH = 1000;
