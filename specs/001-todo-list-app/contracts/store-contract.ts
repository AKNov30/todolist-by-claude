/**
 * Store Contract
 *
 * Defines the Zustand store shape and actions.
 * This is the single source of truth for application state.
 *
 * Constitution Principle VII: Centralized state management.
 */

import type {
  Task,
  CreateTaskInput,
  UpdateTaskInput,
  StatusFilter,
  PriorityFilter,
  SortField,
} from "./task-service";

// ============================================================
// Store State (persisted + UI state)
// ============================================================

export interface TaskStoreState {
  // --- Data ---
  tasks: Task[];

  // --- UI State ---
  filter: StatusFilter;
  priorityFilter: PriorityFilter;
  sortBy: SortField;
  searchQuery: string;
}

// ============================================================
// Store Actions
// ============================================================

export interface TaskStoreActions {
  // --- Task CRUD ---
  addTask: (input: CreateTaskInput) => Task | null;
  updateTask: (id: string, input: UpdateTaskInput) => Task | null;
  deleteTask: (id: string) => boolean;
  toggleTask: (id: string) => void;

  // --- Bulk Actions ---
  markAllComplete: () => void;
  clearCompleted: () => void;

  // --- Filters & Search ---
  setFilter: (filter: StatusFilter) => void;
  setPriorityFilter: (filter: PriorityFilter) => void;
  setSortBy: (sortBy: SortField) => void;
  setSearchQuery: (query: string) => void;

  // --- Persistence ---
  loadFromStorage: () => void;
}

// ============================================================
// Derived Selectors (computed from state, not stored)
// ============================================================

export interface TaskStoreSelectors {
  /** Tasks after applying all active filters, search, and sort. */
  getFilteredTasks: () => Task[];

  /** Count of pending tasks (always from full unfiltered list). */
  getPendingCount: () => number;

  /** Total task count (always from full unfiltered list). */
  getTotalCount: () => number;
}

// ============================================================
// Combined Store Type
// ============================================================

export type TaskStore = TaskStoreState & TaskStoreActions & TaskStoreSelectors;
