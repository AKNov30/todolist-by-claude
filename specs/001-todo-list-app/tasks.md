# Tasks: Todo List Application

**Input**: Design documents from `/specs/001-todo-list-app/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: TDD is MANDATORY per Constitution Principle II. All tests MUST be written FIRST, verified to FAIL, then implementation makes them pass.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Scaffold React + TypeScript project with all tooling configured

- [x] T001 Create Vite + React + TypeScript project using `npm create vite@latest . -- --template react-ts` in repository root
- [x] T002 [P] Install runtime dependencies: `zustand` for state management
- [x] T003 [P] Install dev dependencies: `@tailwindcss/vite`, `tailwindcss`, `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`, `eslint`, `prettier`, `eslint-config-prettier`
- [x] T004 [P] Configure TypeScript strict mode in tsconfig.json (`"strict": true`), ESLint with React rules, and Prettier with consistent formatting
- [x] T005 [P] Configure Tailwind CSS (vite.config.ts plugin + src/index.css directives) and Vitest (vitest.config.ts with jsdom environment + tests/setup.ts)
- [x] T006 Verify setup: `npm run dev`, `npm run test:run`, `npm run lint`, `npm run type-check`, and `npm run build` all succeed with zero errors

**Checkpoint**: Tooling ready — all dev commands work. Commit with `chore: scaffold Vite + React + TS project with tooling`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core types, utilities, and services that ALL user stories depend on

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T007 [P] Define Task entity types and all related interfaces (Task, CreateTaskInput, UpdateTaskInput, TaskStatus, TaskPriority, SortField, StatusFilter, PriorityFilter) in src/types/task.ts per contracts/task-service.ts
- [x] T008 [P] Define app constants (STORAGE_KEY, PRIORITY_COLORS, PRIORITY_ORDER, DEFAULT_PRIORITY, DEFAULT_SORT, DEFAULT_FILTER) in src/utils/constants.ts
- [x] T009 Write unit tests for dateUtils (isOverdue returns true for past dates, false for future/null; formatDate produces readable output) in tests/unit/dateUtils.test.ts
- [x] T010 Implement dateUtils (isOverdue, formatDate) in src/utils/dateUtils.ts — make tests pass
- [x] T011 Write unit tests for storageService (loadTasks returns empty array when nothing stored, loadTasks parses valid JSON, loadTasks returns empty array for invalid JSON, saveTasks writes to localStorage, saveTasks returns false when storage full) in tests/unit/storageService.test.ts
- [x] T012 Implement storageService (loadTasks, saveTasks) in src/services/storageService.ts — make tests pass
- [x] T013 Write unit tests for validationService.validateCreateInput (rejects empty title, rejects whitespace-only title, rejects title > 150 chars, accepts valid title, rejects description > 1000 chars) in tests/unit/validationService.test.ts
- [x] T014 Implement validationService.validateCreateInput in src/services/validationService.ts — make tests pass
- [x] T015 [P] Create reusable Button component (variants: primary, danger, ghost; disabled state; aria-label prop) in src/components/shared/Button.tsx
- [x] T016 [P] Create reusable Input component (label, placeholder, maxLength, error message display, onChange/onKeyDown handlers) in src/components/shared/Input.tsx
- [x] T017 [P] Create reusable Modal component (title, message, confirm/cancel buttons, overlay click to cancel, focus trap) in src/components/shared/Modal.tsx
- [x] T018 Set up App shell with basic layout structure (header area, main content area, footer area) in src/App.tsx, entry point in src/main.tsx, Tailwind directives in src/index.css

**Checkpoint**: Foundation ready — types, utils, core services, and shared components available. Commit with `feat: add foundational types, services, and shared components`.

---

## Phase 3: User Story 1 — Create and Complete Tasks (Priority: P1) MVP

**Goal**: Users can add tasks, toggle completion, delete with confirmation, and data persists across browser refreshes.

**Independent Test**: Open app → add several tasks → complete some → delete one → refresh browser → verify all tasks in correct state.

### Tests for User Story 1 (TDD — write FIRST, verify FAIL)

- [x] T019 [US1] Write unit tests for taskService (createTask generates UUID/timestamps/pending status, createTask validates via validationService, deleteTask removes task and returns true, deleteTask returns false for unknown id, toggleTaskStatus flips pending↔completed, toggleTaskStatus updates updatedAt, getTask returns task or undefined, getAllTasks returns all tasks) in tests/unit/taskService.test.ts

### Implementation for User Story 1

- [x] T020 [US1] Implement taskService (createTask, deleteTask, toggleTaskStatus, getTask, getAllTasks) in src/services/taskService.ts — make tests pass
- [x] T021 [US1] Implement taskStore with Zustand (tasks state, addTask, deleteTask, toggleTask actions, loadFromStorage, auto-save to localStorage on every mutation via subscribe) in src/store/taskStore.ts
- [x] T022 [US1] Write integration test for TaskInput (typing title + Enter creates task, empty title shows validation error, input clears after successful add, maxLength 150 enforced) in tests/integration/TaskInput.test.tsx
- [x] T023 [US1] Implement TaskInput component (text input with placeholder, Enter key handler, validation feedback, calls store.addTask) in src/components/TaskInput/TaskInput.tsx
- [x] T024 [US1] Write integration test for TaskItem (checkbox toggles status, completed task shows strikethrough, delete button opens Modal, confirm deletes task, cancel keeps task) in tests/integration/TaskItem.test.tsx
- [x] T025 [US1] Implement TaskItem component (checkbox, title with conditional strikethrough, delete button triggering Modal confirmation) in src/components/TaskItem/TaskItem.tsx
- [x] T026 [US1] Write integration test for TaskList (renders list of tasks, shows empty state when no tasks, updates when tasks change) in tests/integration/TaskList.test.tsx
- [x] T027 [US1] Implement TaskList component (maps tasks to TaskItem, displays empty state message "No tasks yet. Add one above!") in src/components/TaskList/TaskList.tsx
- [x] T028 [US1] Wire App.tsx: integrate TaskInput + TaskList with taskStore, call loadFromStorage on mount
- [x] T029 [US1] Write integration test for full US1 flow (add task → appears in list, toggle → strikethrough, delete → confirm → removed, persistence after simulated reload) in tests/integration/App.test.tsx
- [x] T030 [US1] Run full test suite, verify all US1 acceptance scenarios pass, fix any failures

**Checkpoint**: US1 MVP complete — users can create, complete, delete tasks with persistence. Commit with `feat: implement US1 — task CRUD with persistence (MVP)`.

---

## Phase 4: User Story 2 — Edit and Enrich Tasks (Priority: P2)

**Goal**: Users can edit task title/description, set priority (color-coded badge), set due date, and see overdue highlighting.

**Independent Test**: Create task → edit title and description → assign priority → set due date → refresh → verify all edits persist. Set past due date → verify red highlight.

### Tests for User Story 2 (TDD — write FIRST, verify FAIL)

- [x] T031 [US2] Write unit tests for taskService.updateTask (updates title, updates description, updates priority, updates dueDate, updates updatedAt timestamp, rejects invalid title via validationService, throws for unknown task id) in tests/unit/taskService.test.ts (extend existing file)
- [x] T032 [US2] Write unit tests for validationService.validateUpdateInput (rejects empty title if provided, rejects title > 150 chars, rejects description > 1000 chars, accepts partial updates, accepts valid full update) in tests/unit/validationService.test.ts (extend existing file)

### Implementation for User Story 2

- [x] T033 [US2] Implement taskService.updateTask in src/services/taskService.ts — make tests pass
- [x] T034 [US2] Implement validationService.validateUpdateInput in src/services/validationService.ts — make tests pass
- [x] T035 [US2] Extend taskStore with updateTask action in src/store/taskStore.ts
- [x] T036 [US2] Create Badge component (color-coded priority: green for low, yellow for medium, red for high; accepts priority prop) in src/components/shared/Badge.tsx
- [x] T037 [US2] Write integration test for TaskItem edit mode (click edit → fields become editable, save updates task, cancel reverts changes, priority selector shows Badge, due date picker works, overdue date shows red) in tests/integration/TaskItem.test.tsx (extend existing file)
- [x] T038 [US2] Implement TaskItem edit mode: inline title/description editing, priority dropdown with Badge preview, date input for due date, overdue date highlighted in red, save/cancel buttons in src/components/TaskItem/TaskItem.tsx
- [x] T039 [US2] Write integration test verifying edit persistence (edit task → refresh → edits preserved) in tests/integration/App.test.tsx (extend existing file)
- [x] T040 [US2] Run full test suite, verify all US2 acceptance scenarios pass, fix any failures

**Checkpoint**: US2 complete — tasks can be edited with priority badges and due dates. Commit with `feat: implement US2 — task editing, priority, and due dates`.

---

## Phase 5: User Story 3 — Organize and Find Tasks (Priority: P3)

**Goal**: Users can filter by status/priority, sort by date/priority, search by title keyword, and see task count summary.

**Independent Test**: Create 10+ tasks with varying status/priority/dates → verify each filter returns correct subset → verify each sort order → search by keyword → check footer count accuracy.

### Tests for User Story 3 (TDD — write FIRST, verify FAIL)

- [x] T041 [US3] Write unit tests for filterService (filterByStatus returns only matching status, filterByPriority returns only matching priority, searchByTitle is case-insensitive partial match, searchByTitle with empty query returns all, sortTasks by createdAt newest first, sortTasks by dueDate earliest first with nulls last, sortTasks by priority high→medium→low, applyFiltersAndSort chains all operations) in tests/unit/filterService.test.ts

### Implementation for User Story 3

- [x] T042 [US3] Implement filterService (filterByStatus, filterByPriority, searchByTitle, sortTasks, applyFiltersAndSort) in src/services/filterService.ts — make tests pass
- [x] T043 [US3] Extend taskStore with filter/priorityFilter/sortBy/searchQuery state, setter actions (setFilter, setPriorityFilter, setSortBy, setSearchQuery), and derived selectors (getFilteredTasks, getPendingCount, getTotalCount) in src/store/taskStore.ts
- [x] T044 [US3] Write integration test for Header (renders app title, search input updates searchQuery in store, clearing search restores full list) in tests/integration/Header.test.tsx
- [x] T045 [US3] Implement Header component (app title + search Input that calls store.setSearchQuery on change) in src/components/Header/Header.tsx
- [x] T046 [US3] Write integration test for FilterBar (status filter tabs highlight active, clicking tab changes filter, priority filter changes, sort dropdown changes sort order) in tests/integration/FilterBar.test.tsx
- [x] T047 [US3] Implement FilterBar component (status tabs: All/Pending/Completed, priority filter buttons: All/Low/Medium/High, sort dropdown: Created Date/Due Date/Priority) in src/components/FilterBar/FilterBar.tsx
- [x] T048 [US3] Write integration test for Footer (displays correct "X of Y tasks remaining" count, count reflects total not filtered view) in tests/integration/Footer.test.tsx
- [x] T049 [US3] Implement Footer component (task count summary using store.getPendingCount and store.getTotalCount) in src/components/Footer/Footer.tsx
- [x] T050 [US3] Update App.tsx to integrate Header, FilterBar, Footer, and wire TaskList to use store.getFilteredTasks instead of raw tasks
- [x] T051 [US3] Write integration test for full filter/sort/search flow (apply status filter → correct tasks shown, apply priority filter → correct tasks shown, search → matches only, sort → correct order, combined filters work together) in tests/integration/App.test.tsx (extend existing file)
- [x] T052 [US3] Run full test suite, verify all US3 acceptance scenarios pass, fix any failures

**Checkpoint**: US3 complete — full filtering, sorting, search, and task count. Commit with `feat: implement US3 — filters, sort, search, and task count`.

---

## Phase 6: User Story 4 — Bulk Actions and UX Polish (Priority: P4)

**Goal**: Mark all complete, clear completed, smooth animations, keyboard accessibility, responsive layout, WCAG 2.1 AA compliance.

**Independent Test**: Create multiple tasks → "Mark all complete" → verify all toggled → "Clear completed" → verify removed. Resize browser → verify responsive. Navigate via keyboard only → verify all elements reachable.

### Tests for User Story 4 (TDD — write FIRST, verify FAIL)

- [x] T053 [US4] Write unit tests for taskStore.markAllComplete (all pending become completed, already-completed unchanged) and taskStore.clearCompleted (removes all completed, pending unchanged, persists to storage) in tests/unit/taskStore.test.ts (extend existing file)

### Implementation for User Story 4

- [x] T054 [US4] Implement markAllComplete and clearCompleted actions in src/store/taskStore.ts — make tests pass
- [x] T055 [US4] Write integration test for Footer bulk actions ("Mark all complete" button marks all tasks, "Clear completed" button removes completed tasks, buttons disabled when not applicable) in tests/integration/Footer.test.tsx (extend existing file)
- [x] T056 [US4] Add "Mark all complete" and "Clear completed" buttons to Footer in src/components/Footer/Footer.tsx
- [x] T057 [US4] Add CSS transition animations for task add (fade-in/slide-down), remove (fade-out/slide-up), and complete (strikethrough transition) in src/components/TaskItem/TaskItem.tsx and src/components/TaskList/TaskList.tsx
- [x] T058 [US4] Implement keyboard navigation: Tab order for all interactive elements, Enter to submit forms, Space to toggle checkboxes, Escape to close modals across all components
- [x] T059 [US4] Implement responsive layout: mobile (< 768px) single column full-width, tablet stacked, desktop (> 1024px) centered max-width container in src/App.tsx and all components using Tailwind responsive classes
- [x] T060 [US4] Run WCAG 2.1 AA audit: verify aria-labels on all buttons, sufficient color contrast ratios, visible focus indicators, screen reader compatibility, and fix any violations
- [x] T061 [US4] Write integration test for keyboard navigation and accessibility (Tab through all elements, Enter/Space interactions, aria attributes present) in tests/integration/App.test.tsx (extend existing file)
- [x] T062 [US4] Run full test suite, verify all US4 acceptance scenarios pass, fix any failures

**Checkpoint**: US4 complete — bulk actions, animations, keyboard accessible, responsive, WCAG compliant. Commit with `feat: implement US4 — bulk actions, animations, keyboard nav, and accessibility`.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, optimization, and cleanup

- [x] T063 Run full test suite (`npm run test:run`) — all tests must pass with zero failures
- [x] T064 [P] Run type-check (`npm run type-check`) — zero TypeScript errors
- [x] T065 [P] Run linter (`npm run lint`) — zero warnings or errors
- [x] T066 Production build (`npm run build`) — verify clean build and bundle size < 100KB
- [x] T067 Run quickstart.md verification steps end-to-end (all 6 verification steps pass)
- [x] T068 Final code review: remove dead code, unused imports, TODO comments; verify all files follow naming conventions

**Checkpoint**: All done. Commit with `chore: final polish, verification, and cleanup`.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - US1 (Phase 3): Can start after Foundational — no dependencies on other stories
  - US2 (Phase 4): Can start after Foundational — builds on US1 components (TaskItem extension)
  - US3 (Phase 5): Can start after Foundational — adds new components (Header, FilterBar, Footer)
  - US4 (Phase 6): Depends on US1 + US3 completion (bulk actions in Footer, animations on existing components)
- **Polish (Phase 7)**: Depends on all user stories being complete

### User Story Dependencies

```text
Phase 1: Setup
    │
    ▼
Phase 2: Foundational
    │
    ├──────────────────────────┐
    ▼                          ▼
Phase 3: US1 (P1)        Phase 5: US3 (P3)*
    │                          │
    ▼                          │
Phase 4: US2 (P2)             │
    │                          │
    ├──────────────────────────┘
    ▼
Phase 6: US4 (P4)
    │
    ▼
Phase 7: Polish

* US3 can start after Foundational, but recommended after US1
  so TaskList is available to wire with filtered results.
```

### Within Each User Story

1. Tests MUST be written and FAIL before implementation
2. Services before store extensions
3. Store before components
4. Components before App.tsx integration
5. Integration test at story end
6. Verification and commit after each story

### Parallel Opportunities

**Phase 2 parallel groups:**
```text
Group A (no dependencies): T007, T008 — types and constants
Group B (after Group A): T009/T010, T011/T012, T013/T014 — TDD pairs (sequential within pair, parallel across pairs)
Group C (after Group A): T015, T016, T017 — shared components
```

**US1 parallel within phase:**
```text
After T020 (taskService done): T021 (store) can start
After T021 (store done): T022/T023, T024/T025, T026/T027 — component TDD pairs can be parallel
```

**US3 parallel within phase:**
```text
After T042/T043 (filterService + store done): T044/T045, T046/T047, T048/T049 — component TDD pairs can be parallel
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test US1 independently
5. Deploy/demo if ready — users can add, complete, and delete tasks

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy (MVP!)
3. Add User Story 2 → Test independently → Deploy (editing + priority)
4. Add User Story 3 → Test independently → Deploy (filters + search)
5. Add User Story 4 → Test independently → Deploy (polish + accessibility)
6. Each story adds value without breaking previous stories

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable
- TDD is NON-NEGOTIABLE: write tests FIRST, verify they FAIL, then implement
- Commit after each task or logical group (Constitution Principle V)
- Stop at any checkpoint to validate story independently
- Use `frontend-design` skill for UI component creation (Constitution Principle VIII)
- Use `context7` skill for React/Zustand/Tailwind API lookups (Constitution Principle VIII)
