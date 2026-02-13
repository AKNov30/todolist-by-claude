# Data Model: Todo List Application

**Branch**: `001-todo-list-app` | **Date**: 2026-02-13

## Entities

### Task

The primary and only entity in V1. Represents a single to-do item.

| Field | Type | Required | Default | Constraints |
|-------|------|----------|---------|-------------|
| id | string (UUID v4) | Auto-generated | `crypto.randomUUID()` | Unique, immutable after creation |
| title | string | Yes | — | Min 1 char (trimmed), max 150 chars |
| description | string | No | `""` (empty string) | Max 1000 chars |
| status | `"pending"` \| `"completed"` | Auto | `"pending"` | Only two valid states |
| priority | `"low"` \| `"medium"` \| `"high"` | No | `"medium"` | Must be one of the three values |
| dueDate | string (ISO 8601) \| null | No | `null` | ISO date string or null if not set |
| createdAt | string (ISO 8601) | Auto-generated | Current timestamp | Immutable after creation |
| updatedAt | string (ISO 8601) | Auto-generated | Current timestamp | Updated on every modification |

### State Transitions

```text
Task Status:
  pending ──(toggle)──► completed
  completed ──(toggle)──► pending

Task Lifecycle:
  [create] ──► pending ──► completed ──► [delete]
                  │                          ▲
                  └──────────────────────────┘
                         (direct delete)
```

### Validation Rules

- **Title**: Must not be empty or whitespace-only after trimming. Must not exceed 150 characters.
- **Description**: Must not exceed 1000 characters. Empty string is valid.
- **Priority**: Must be exactly `"low"`, `"medium"`, or `"high"`. Defaults to `"medium"` if not provided.
- **Due Date**: Must be a valid ISO 8601 date string or null. Past dates are allowed (shown as overdue).
- **Status**: Must be exactly `"pending"` or `"completed"`. Cannot be set directly on creation (always starts as `"pending"`).

## Application State

### TaskStore (Zustand)

The centralized state for the entire application.

| Field | Type | Description |
|-------|------|-------------|
| tasks | Task[] | All tasks in the application |
| filter | `"all"` \| `"pending"` \| `"completed"` | Active status filter |
| priorityFilter | `"all"` \| `"low"` \| `"medium"` \| `"high"` | Active priority filter |
| sortBy | `"createdAt"` \| `"dueDate"` \| `"priority"` | Active sort field |
| searchQuery | string | Current search text |

### Derived State (computed, not stored)

| Derived | Computation |
|---------|-------------|
| filteredTasks | tasks → apply status filter → apply priority filter → apply search → apply sort |
| pendingCount | count of tasks where status === "pending" |
| totalCount | total number of tasks |
| taskCountSummary | `"${pendingCount} of ${totalCount} tasks remaining"` |

## Storage Schema

### localStorage Key

- **Key**: `"todolist-tasks"`
- **Value**: JSON-serialized `Task[]`

### Storage Operations

- **Read**: Parse JSON from localStorage on app initialization. If null or invalid JSON, default to empty array.
- **Write**: Serialize entire `Task[]` to JSON and save to localStorage after every state mutation.
- **Error Handling**: If write fails (storage full), show user notification. Existing in-memory state is preserved.

### Data Integrity

- On load, validate each task against the schema. Discard malformed entries and log a warning.
- Timestamps are stored as ISO 8601 strings for JSON serialization compatibility.
- UUIDs are stored as strings.
