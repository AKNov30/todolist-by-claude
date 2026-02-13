export type TaskStatus = "pending" | "completed";
export type TaskPriority = "low" | "medium" | "high";
export type SortField = "createdAt" | "dueDate" | "priority";
export type StatusFilter = "all" | "pending" | "completed";
export type PriorityFilter = "all" | "low" | "medium" | "high";

export interface Task {
  readonly id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  readonly createdAt: string;
  updatedAt: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: string | null;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  priority?: TaskPriority;
  dueDate?: string | null;
}
