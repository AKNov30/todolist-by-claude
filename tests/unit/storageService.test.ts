import { describe, it, expect, beforeEach, vi } from "vitest";
import { loadTasks, saveTasks } from "../../src/services/storageService";
import { STORAGE_KEY } from "../../src/utils/constants";
import type { Task } from "../../src/types/task";

const mockTask: Task = {
  id: "test-id",
  title: "Test Task",
  description: "",
  status: "pending",
  priority: "medium",
  dueDate: null,
  createdAt: "2025-01-01T00:00:00.000Z",
  updatedAt: "2025-01-01T00:00:00.000Z",
};

beforeEach(() => {
  localStorage.clear();
});

describe("loadTasks", () => {
  it("returns empty array when nothing stored", () => {
    expect(loadTasks()).toEqual([]);
  });

  it("parses valid JSON from localStorage", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([mockTask]));
    expect(loadTasks()).toEqual([mockTask]);
  });

  it("returns empty array for invalid JSON", () => {
    localStorage.setItem(STORAGE_KEY, "not-json");
    expect(loadTasks()).toEqual([]);
  });

  it("returns empty array for non-array JSON", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ foo: "bar" }));
    expect(loadTasks()).toEqual([]);
  });
});

describe("saveTasks", () => {
  it("writes tasks to localStorage", () => {
    saveTasks([mockTask]);
    const stored = localStorage.getItem(STORAGE_KEY);
    expect(stored).not.toBeNull();
    expect(JSON.parse(stored!)).toEqual([mockTask]);
  });

  it("returns true on success", () => {
    expect(saveTasks([mockTask])).toBe(true);
  });

  it("returns false when storage is full", () => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = vi.fn(() => {
      throw new DOMException("quota exceeded", "QuotaExceededError");
    });
    expect(saveTasks([mockTask])).toBe(false);
    Storage.prototype.setItem = original;
  });
});
