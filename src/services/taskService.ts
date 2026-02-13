import type { Task, CreateTaskInput, UpdateTaskInput } from "../types/task";
import { validateCreateInput, validateUpdateInput } from "./validationService";
import { DEFAULT_PRIORITY } from "../utils/constants";

let tasks: Task[] = [];

export function resetTasks(): void {
  tasks = [];
}

export function setTasks(newTasks: Task[]): void {
  tasks = [...newTasks];
}

export function createTask(input: CreateTaskInput): Task {
  const validation = validateCreateInput(input);
  if (!validation.valid) {
    throw new Error(validation.errors.join(", "));
  }

  const now = new Date().toISOString();
  const task: Task = {
    id: crypto.randomUUID(),
    title: input.title.trim(),
    description: input.description ?? "",
    status: "pending",
    priority: input.priority ?? DEFAULT_PRIORITY,
    dueDate: input.dueDate ?? null,
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(task);
  return task;
}

export function updateTask(id: string, input: UpdateTaskInput): Task {
  const validation = validateUpdateInput(input);
  if (!validation.valid) {
    throw new Error(validation.errors.join(", "));
  }

  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) throw new Error(`Task not found: ${id}`);

  const existing = tasks[index]!;
  const updated: Task = {
    ...existing,
    title: input.title !== undefined ? input.title.trim() : existing.title,
    description:
      input.description !== undefined
        ? input.description
        : existing.description,
    priority:
      input.priority !== undefined ? input.priority : existing.priority,
    dueDate: input.dueDate !== undefined ? input.dueDate : existing.dueDate,
    updatedAt: new Date().toISOString(),
  };

  tasks[index] = updated;
  return updated;
}

export function deleteTask(id: string): boolean {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

export function toggleTaskStatus(id: string): Task {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) throw new Error(`Task not found: ${id}`);

  const existing = tasks[index]!;
  const updated: Task = {
    ...existing,
    status: existing.status === "pending" ? "completed" : "pending",
    updatedAt: new Date().toISOString(),
  };

  tasks[index] = updated;
  return updated;
}

export function markAllComplete(): number {
  let count = 0;
  tasks = tasks.map((t) => {
    if (t.status === "pending") {
      count++;
      return { ...t, status: "completed" as const, updatedAt: new Date().toISOString() };
    }
    return t;
  });
  return count;
}

export function clearCompleted(): number {
  const before = tasks.length;
  tasks = tasks.filter((t) => t.status !== "completed");
  return before - tasks.length;
}

export function getTask(id: string): Task | undefined {
  return tasks.find((t) => t.id === id);
}

export function getAllTasks(): Task[] {
  return [...tasks];
}
