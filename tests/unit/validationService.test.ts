import { describe, it, expect } from "vitest";
import {
  validateCreateInput,
  validateUpdateInput,
} from "../../src/services/validationService";

describe("validateCreateInput", () => {
  it("rejects empty title", () => {
    const result = validateCreateInput({ title: "" });
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it("rejects whitespace-only title", () => {
    const result = validateCreateInput({ title: "   " });
    expect(result.valid).toBe(false);
  });

  it("rejects title exceeding 150 characters", () => {
    const result = validateCreateInput({ title: "a".repeat(151) });
    expect(result.valid).toBe(false);
  });

  it("accepts valid title", () => {
    const result = validateCreateInput({ title: "Buy groceries" });
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it("rejects description exceeding 1000 characters", () => {
    const result = validateCreateInput({
      title: "Test",
      description: "a".repeat(1001),
    });
    expect(result.valid).toBe(false);
  });

  it("accepts title at exactly 150 characters", () => {
    const result = validateCreateInput({ title: "a".repeat(150) });
    expect(result.valid).toBe(true);
  });
});

describe("validateUpdateInput", () => {
  it("rejects empty title if provided", () => {
    const result = validateUpdateInput({ title: "" });
    expect(result.valid).toBe(false);
  });

  it("rejects title exceeding 150 chars", () => {
    const result = validateUpdateInput({ title: "a".repeat(151) });
    expect(result.valid).toBe(false);
  });

  it("rejects description exceeding 1000 chars", () => {
    const result = validateUpdateInput({ description: "a".repeat(1001) });
    expect(result.valid).toBe(false);
  });

  it("accepts partial update with valid fields", () => {
    const result = validateUpdateInput({ title: "Updated" });
    expect(result.valid).toBe(true);
  });

  it("accepts valid full update", () => {
    const result = validateUpdateInput({
      title: "Updated",
      description: "New description",
    });
    expect(result.valid).toBe(true);
  });
});
