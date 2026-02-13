import { create } from "zustand";
import type {
  Task,
  CreateTaskInput,
  UpdateTaskInput,
  StatusFilter,
  PriorityFilter,
  SortField,
} from "../types/task";
import {
  createTask,
  updateTask,
  deleteTask,
  toggleTaskStatus,
  markAllComplete,
  clearCompleted,
  getAllTasks,
  setTasks,
  resetTasks,
} from "../services/taskService";
import {
  filterByStatus,
  filterByPriority,
  searchByTitle,
  sortTasks,
} from "../services/filterService";
import { loadTasks, saveTasks } from "../services/storageService";
import { DEFAULT_FILTER, DEFAULT_SORT } from "../utils/constants";

interface TaskStore {
  tasks: Task[];
  filter: StatusFilter;
  priorityFilter: PriorityFilter;
  sortBy: SortField;
  searchQuery: string;

  addTask: (input: CreateTaskInput) => Task | null;
  updateTask: (id: string, input: UpdateTaskInput) => Task | null;
  deleteTask: (id: string) => boolean;
  toggleTask: (id: string) => void;
  markAllComplete: () => void;
  clearCompleted: () => void;

  setFilter: (filter: StatusFilter) => void;
  setPriorityFilter: (filter: PriorityFilter) => void;
  setSortBy: (sortBy: SortField) => void;
  setSearchQuery: (query: string) => void;

  loadFromStorage: () => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  filter: DEFAULT_FILTER,
  priorityFilter: "all",
  sortBy: DEFAULT_SORT,
  searchQuery: "",

  addTask: (input) => {
    try {
      const task = createTask(input);
      const tasks = getAllTasks();
      set({ tasks });
      saveTasks(tasks);
      return task;
    } catch {
      return null;
    }
  },

  updateTask: (id, input) => {
    try {
      const task = updateTask(id, input);
      const tasks = getAllTasks();
      set({ tasks });
      saveTasks(tasks);
      return task;
    } catch {
      return null;
    }
  },

  deleteTask: (id) => {
    const result = deleteTask(id);
    if (result) {
      const tasks = getAllTasks();
      set({ tasks });
      saveTasks(tasks);
    }
    return result;
  },

  toggleTask: (id) => {
    try {
      toggleTaskStatus(id);
      const tasks = getAllTasks();
      set({ tasks });
      saveTasks(tasks);
    } catch {
      // Task not found — ignore
    }
  },

  markAllComplete: () => {
    markAllComplete();
    const tasks = getAllTasks();
    set({ tasks });
    saveTasks(tasks);
  },

  clearCompleted: () => {
    clearCompleted();
    const tasks = getAllTasks();
    set({ tasks });
    saveTasks(tasks);
  },

  setFilter: (filter) => set({ filter }),
  setPriorityFilter: (priorityFilter) => set({ priorityFilter }),
  setSortBy: (sortBy) => set({ sortBy }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),

  loadFromStorage: () => {
    resetTasks();
    const loaded = loadTasks();
    setTasks(loaded);
    set({ tasks: loaded });
  },

}));

/* ── Standalone selectors (safe for use in React components) ── */

export function selectFilteredTasks(state: TaskStore): Task[] {
  let result = filterByStatus(state.tasks, state.filter);
  result = filterByPriority(result, state.priorityFilter);
  result = searchByTitle(result, state.searchQuery);
  result = sortTasks(result, state.sortBy);
  return result;
}

export function selectPendingCount(state: TaskStore): number {
  return state.tasks.filter((t) => t.status === "pending").length;
}

export function selectTotalCount(state: TaskStore): number {
  return state.tasks.length;
}
