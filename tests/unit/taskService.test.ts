import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  createTask,
  deleteTask,
  toggleTaskStatus,
  getTask,
  getAllTasks,
  resetTasks,
} from "../../src/services/taskService";

beforeEach(() => {
  resetTasks();
});

describe("createTask", () => {
  it("creates a task with generated id and timestamps", () => {
    const task = createTask({ title: "Buy groceries" });
    expect(task.id).toBeTruthy();
    expect(task.createdAt).toBeTruthy();
    expect(task.updatedAt).toBeTruthy();
  });

  it("sets status to pending", () => {
    const task = createTask({ title: "Buy groceries" });
    expect(task.status).toBe("pending");
  });

  it("sets default priority to medium", () => {
    const task = createTask({ title: "Buy groceries" });
    expect(task.priority).toBe("medium");
  });

  it("trims the title", () => {
    const task = createTask({ title: "  Buy groceries  " });
    expect(task.title).toBe("Buy groceries");
  });

  it("sets description to empty string by default", () => {
    const task = createTask({ title: "Buy groceries" });
    expect(task.description).toBe("");
  });

  it("uses provided priority", () => {
    const task = createTask({ title: "Urgent", priority: "high" });
    expect(task.priority).toBe("high");
  });

  it("uses provided due date", () => {
    const task = createTask({ title: "Test", dueDate: "2025-12-31" });
    expect(task.dueDate).toBe("2025-12-31");
  });

  it("throws for empty title", () => {
    expect(() => createTask({ title: "" })).toThrow();
  });

  it("throws for whitespace-only title", () => {
    expect(() => createTask({ title: "   " })).toThrow();
  });
});

describe("deleteTask", () => {
  it("removes task and returns true", () => {
    const task = createTask({ title: "Test" });
    expect(deleteTask(task.id)).toBe(true);
    expect(getTask(task.id)).toBeUndefined();
  });

  it("returns false for unknown id", () => {
    expect(deleteTask("nonexistent")).toBe(false);
  });
});

describe("toggleTaskStatus", () => {
  it("flips pending to completed", () => {
    const task = createTask({ title: "Test" });
    const toggled = toggleTaskStatus(task.id);
    expect(toggled.status).toBe("completed");
  });

  it("flips completed back to pending", () => {
    const task = createTask({ title: "Test" });
    toggleTaskStatus(task.id);
    const toggled = toggleTaskStatus(task.id);
    expect(toggled.status).toBe("pending");
  });

  it("updates updatedAt timestamp", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2025-01-01T00:00:00Z"));
    const task = createTask({ title: "Test" });
    const original = task.updatedAt;

    vi.setSystemTime(new Date("2025-01-01T00:01:00Z"));
    const toggled = toggleTaskStatus(task.id);
    expect(toggled.updatedAt).not.toBe(original);
    vi.useRealTimers();
  });

  it("throws for unknown id", () => {
    expect(() => toggleTaskStatus("nonexistent")).toThrow();
  });
});

describe("getTask", () => {
  it("returns task by id", () => {
    const task = createTask({ title: "Test" });
    expect(getTask(task.id)).toEqual(task);
  });

  it("returns undefined for unknown id", () => {
    expect(getTask("nonexistent")).toBeUndefined();
  });
});

describe("getAllTasks", () => {
  it("returns all tasks", () => {
    createTask({ title: "Task 1" });
    createTask({ title: "Task 2" });
    expect(getAllTasks()).toHaveLength(2);
  });

  it("returns empty array initially", () => {
    expect(getAllTasks()).toEqual([]);
  });
});
