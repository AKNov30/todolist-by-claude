import { describe, it, expect } from "vitest";
import {
  filterByStatus,
  filterByPriority,
  searchByTitle,
  sortTasks,
} from "../../src/services/filterService";
import type { Task } from "../../src/types/task";

const makeTasks = (): Task[] => [
  {
    id: "1",
    title: "Buy groceries",
    description: "",
    status: "pending",
    priority: "high",
    dueDate: "2025-06-15",
    createdAt: "2025-01-01T00:00:00Z",
    updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "2",
    title: "Clean house",
    description: "",
    status: "completed",
    priority: "low",
    dueDate: "2025-07-01",
    createdAt: "2025-01-02T00:00:00Z",
    updatedAt: "2025-01-02T00:00:00Z",
  },
  {
    id: "3",
    title: "Read book",
    description: "",
    status: "pending",
    priority: "medium",
    dueDate: null,
    createdAt: "2025-01-03T00:00:00Z",
    updatedAt: "2025-01-03T00:00:00Z",
  },
];

describe("filterByStatus", () => {
  it("returns all tasks for 'all'", () => {
    expect(filterByStatus(makeTasks(), "all")).toHaveLength(3);
  });
  it("returns only pending tasks", () => {
    const result = filterByStatus(makeTasks(), "pending");
    expect(result).toHaveLength(2);
    expect(result.every((t) => t.status === "pending")).toBe(true);
  });
  it("returns only completed tasks", () => {
    const result = filterByStatus(makeTasks(), "completed");
    expect(result).toHaveLength(1);
    expect(result[0]!.status).toBe("completed");
  });
});

describe("filterByPriority", () => {
  it("returns all tasks for 'all'", () => {
    expect(filterByPriority(makeTasks(), "all")).toHaveLength(3);
  });
  it("returns only high priority", () => {
    const result = filterByPriority(makeTasks(), "high");
    expect(result).toHaveLength(1);
    expect(result[0]!.priority).toBe("high");
  });
});

describe("searchByTitle", () => {
  it("returns all for empty query", () => {
    expect(searchByTitle(makeTasks(), "")).toHaveLength(3);
  });
  it("is case-insensitive", () => {
    expect(searchByTitle(makeTasks(), "BUY")).toHaveLength(1);
  });
  it("matches partial words", () => {
    expect(searchByTitle(makeTasks(), "gro")).toHaveLength(1);
  });
  it("returns empty for no match", () => {
    expect(searchByTitle(makeTasks(), "xyz")).toHaveLength(0);
  });
});

describe("sortTasks", () => {
  it("sorts by createdAt newest first", () => {
    const result = sortTasks(makeTasks(), "createdAt");
    expect(result[0]!.id).toBe("3");
    expect(result[2]!.id).toBe("1");
  });
  it("sorts by dueDate earliest first with nulls last", () => {
    const result = sortTasks(makeTasks(), "dueDate");
    expect(result[0]!.id).toBe("1");
    expect(result[2]!.id).toBe("3");
  });
  it("sorts by priority high > medium > low", () => {
    const result = sortTasks(makeTasks(), "priority");
    expect(result[0]!.priority).toBe("high");
    expect(result[1]!.priority).toBe("medium");
    expect(result[2]!.priority).toBe("low");
  });
});
