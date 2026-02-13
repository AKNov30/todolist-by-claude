import { describe, it, expect } from "vitest";
import { isOverdue, formatDate } from "../../src/utils/dateUtils";

describe("isOverdue", () => {
  it("returns true for a past date", () => {
    expect(isOverdue("2020-01-01")).toBe(true);
  });

  it("returns false for a future date", () => {
    const future = new Date();
    future.setFullYear(future.getFullYear() + 1);
    expect(isOverdue(future.toISOString().split("T")[0]!)).toBe(false);
  });

  it("returns false for null", () => {
    expect(isOverdue(null)).toBe(false);
  });

  it("returns false for today's date", () => {
    const today = new Date().toISOString().split("T")[0]!;
    expect(isOverdue(today)).toBe(false);
  });
});

describe("formatDate", () => {
  it("produces a readable string for a valid date", () => {
    const result = formatDate("2025-06-15");
    expect(typeof result).toBe("string");
    expect(result.length).toBeGreaterThan(0);
  });

  it("returns empty string for null", () => {
    expect(formatDate(null)).toBe("");
  });
});
