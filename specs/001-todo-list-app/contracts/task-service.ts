/**
 * Task Service Contract
 *
 * Defines the interface between UI components and business logic.
 * This is a client-side-only application (no REST API for V1).
 * The service layer IS the API — components call these functions,
 * never access storage or state directly.
 *
 * Constitution Principle VII: Centralized Business Logic
 */

// ============================================================
// Entity Types
// ============================================================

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
  dueDate: string | null; // ISO 8601 or null
  readonly createdAt: string; // ISO 8601
  updatedAt: string; // ISO 8601
}

// ============================================================
// Input Types (what callers provide)
// ============================================================

export interface CreateTaskInput {
  title: string; // Required, 1-150 chars after trim
  description?: string; // Optional, max 1000 chars
  priority?: TaskPriority; // Optional, defaults to "medium"
  dueDate?: string | null; // Optional, ISO 8601 or null
}

export interface UpdateTaskInput {
  title?: string; // 1-150 chars after trim
  description?: string; // Max 1000 chars
  priority?: TaskPriority;
  dueDate?: string | null;
}

// ============================================================
// Task Service Interface
// ============================================================

export interface TaskService {
  /** Create a new task. Returns the created task with generated id, timestamps, and pending status. */
  createTask(input: CreateTaskInput): Task;

  /** Update an existing task's editable fields. Returns the updated task. Throws if task not found. */
  updateTask(id: string, input: UpdateTaskInput): Task;

  /** Delete a task by id. Returns true if deleted, false if not found. */
  deleteTask(id: string): boolean;

  /** Toggle a task's status between pending and completed. Returns the updated task. Throws if not found. */
  toggleTaskStatus(id: string): Task;

  /** Mark all tasks as completed. Returns the count of tasks that changed status. */
  markAllComplete(): number;

  /** Delete all tasks with status "completed". Returns the count of deleted tasks. */
  clearCompleted(): number;

  /** Get a single task by id. Returns the task or undefined if not found. */
  getTask(id: string): Task | undefined;

  /** Get all tasks (unfiltered, unsorted). */
  getAllTasks(): Task[];
}

// ============================================================
// Filter/Sort Service Interface
// ============================================================

export interface TaskFilterService {
  /** Filter tasks by status. "all" returns all tasks. */
  filterByStatus(tasks: Task[], filter: StatusFilter): Task[];

  /** Filter tasks by priority. "all" returns all tasks. */
  filterByPriority(tasks: Task[], filter: PriorityFilter): Task[];

  /** Filter tasks by title keyword (case-insensitive, partial match). Empty query returns all. */
  searchByTitle(tasks: Task[], query: string): Task[];

  /** Sort tasks by the specified field. */
  sortTasks(tasks: Task[], sortBy: SortField): Task[];

  /** Apply all filters and sort in one call. Returns the filtered+sorted result. */
  applyFiltersAndSort(
    tasks: Task[],
    statusFilter: StatusFilter,
    priorityFilter: PriorityFilter,
    searchQuery: string,
    sortBy: SortField
  ): Task[];
}

// ============================================================
// Storage Service Interface
// ============================================================

export interface StorageService {
  /** Load all tasks from persistent storage. Returns empty array if nothing stored or data is invalid. */
  loadTasks(): Task[];

  /** Save all tasks to persistent storage. Returns true on success, false on failure (e.g., storage full). */
  saveTasks(tasks: Task[]): boolean;
}

// ============================================================
// Validation Service Interface
// ============================================================

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export interface TaskValidationService {
  /** Validate input for creating a task. */
  validateCreateInput(input: CreateTaskInput): ValidationResult;

  /** Validate input for updating a task. */
  validateUpdateInput(input: UpdateTaskInput): ValidationResult;
}
