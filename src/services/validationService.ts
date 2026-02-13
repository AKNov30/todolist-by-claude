import type { CreateTaskInput, UpdateTaskInput } from "../types/task";
import { MAX_TITLE_LENGTH, MAX_DESCRIPTION_LENGTH } from "../utils/constants";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateCreateInput(input: CreateTaskInput): ValidationResult {
  const errors: string[] = [];
  const trimmedTitle = input.title.trim();

  if (trimmedTitle.length === 0) {
    errors.push("Title is required");
  } else if (trimmedTitle.length > MAX_TITLE_LENGTH) {
    errors.push(`Title must be ${MAX_TITLE_LENGTH} characters or fewer`);
  }

  if (
    input.description !== undefined &&
    input.description.length > MAX_DESCRIPTION_LENGTH
  ) {
    errors.push(
      `Description must be ${MAX_DESCRIPTION_LENGTH} characters or fewer`,
    );
  }

  return { valid: errors.length === 0, errors };
}

export function validateUpdateInput(input: UpdateTaskInput): ValidationResult {
  const errors: string[] = [];

  if (input.title !== undefined) {
    const trimmedTitle = input.title.trim();
    if (trimmedTitle.length === 0) {
      errors.push("Title is required");
    } else if (trimmedTitle.length > MAX_TITLE_LENGTH) {
      errors.push(`Title must be ${MAX_TITLE_LENGTH} characters or fewer`);
    }
  }

  if (
    input.description !== undefined &&
    input.description.length > MAX_DESCRIPTION_LENGTH
  ) {
    errors.push(
      `Description must be ${MAX_DESCRIPTION_LENGTH} characters or fewer`,
    );
  }

  return { valid: errors.length === 0, errors };
}
