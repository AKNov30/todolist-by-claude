<!--
  ============================================================================
  SYNC IMPACT REPORT
  ============================================================================
  Version change: 0.0.0 → 1.0.0 (initial ratification)

  Modified principles: N/A (first version)

  Added sections:
    - 8 Core Principles (I through VIII)
    - Development Workflow Standards
    - Quality Gates & Review Process
    - Governance

  Removed sections: N/A

  Templates requiring updates:
    - .specify/templates/plan-template.md         ✅ compatible (Constitution Check section exists)
    - .specify/templates/spec-template.md          ✅ compatible (user stories + requirements aligned)
    - .specify/templates/tasks-template.md          ✅ compatible (TDD flow + commit checkpoints aligned)
    - .specify/templates/checklist-template.md      ✅ compatible (no conflicts)
    - .specify/templates/agent-file-template.md     ✅ compatible (no conflicts)

  Follow-up TODOs: None
  ============================================================================
-->

# todolist-by-claude Constitution

## Core Principles

### I. Code Quality First (NON-NEGOTIABLE)

- All code MUST be clean, readable, and self-documenting.
- Functions and methods MUST follow the Single Responsibility Principle: one function does one thing.
- Naming MUST be descriptive and consistent across the entire codebase (variables, functions, files, folders).
- No dead code, commented-out blocks, or unused imports MUST remain in committed code.
- All code MUST pass linting and formatting checks before commit.
- Type safety MUST be enforced where the language/framework supports it (TypeScript strict mode, Python type hints, etc.).

### II. Test-Driven Development (NON-NEGOTIABLE)

- TDD is mandatory for all features and bug fixes: write tests FIRST, verify they FAIL, then implement.
- The Red-Green-Refactor cycle MUST be strictly followed:
  1. **Red**: Write a failing test that defines the expected behavior.
  2. **Green**: Write the minimum code to make the test pass.
  3. **Refactor**: Clean up while keeping tests green.
- Test coverage MUST include: unit tests for business logic, integration tests for service interactions, and contract tests for API endpoints.
- Tests MUST be independently runnable and deterministic (no test interdependencies, no reliance on external state).
- Edge cases and error paths MUST have explicit test coverage.

### III. User Experience Consistency

- UI components MUST follow a unified design system: consistent spacing, typography, colors, and interaction patterns.
- All user-facing text MUST be clear, concise, and free of technical jargon.
- Loading states, error states, and empty states MUST be handled for every user-facing operation.
- Responsive design MUST be implemented from the start, not retrofitted.
- Accessibility standards (WCAG 2.1 AA minimum) MUST be respected in all UI components.
- User feedback (success/error notifications, progress indicators) MUST be provided for every user action.

### IV. Performance Requirements

- Page/screen initial load MUST complete in under 2 seconds on standard network conditions.
- User interactions (clicks, form submissions) MUST provide feedback within 100ms.
- API responses MUST target < 200ms for standard operations, < 1s for complex queries.
- Bundle size MUST be monitored and optimized: lazy loading, code splitting, and tree shaking MUST be applied.
- No N+1 queries: database access MUST be optimized with proper indexing and query batching.
- Memory leaks MUST be prevented: proper cleanup of event listeners, subscriptions, and timers.

### V. Commit Early, Commit Often

- Every logical unit of work MUST be committed immediately upon completion.
- Commits MUST happen after each completed task, passing test, or meaningful change.
- Commit messages MUST be descriptive and follow conventional commit format (e.g., `feat:`, `fix:`, `refactor:`, `test:`).
- Work in progress MUST NOT be left uncommitted — if pausing, commit with a `wip:` prefix.
- Each commit MUST leave the codebase in a buildable, non-broken state.
- This principle prevents work loss and enables easy rollback when mistakes occur.

### VI. Reusable Components & Functions

- Every piece of UI or logic that appears more than once MUST be extracted into a reusable component or utility function.
- Shared components MUST live in a dedicated directory (e.g., `components/shared/`, `lib/`, `utils/`).
- Reusable functions MUST be pure where possible: same inputs produce same outputs, no side effects.
- Component APIs MUST be designed for flexibility: use props/parameters for customization rather than creating near-duplicate components.
- Before writing new code, developers MUST check if an existing component or utility can be extended or composed to meet the need.
- DRY (Don't Repeat Yourself) applies to logic, styles, constants, and configuration.

### VII. Centralized Business Logic

- All business rules and domain logic MUST reside in a dedicated service/logic layer, separate from UI components and data access.
- UI components MUST NOT contain business logic — they call services and render results.
- Data validation rules MUST be defined once in the business logic layer and reused across API, UI, and tests.
- State management MUST be centralized: a single source of truth for application state, not scattered across components.
- Configuration, constants, and environment-specific values MUST be centralized in dedicated config files.
- This separation enables independent testing of business rules without UI or database dependencies.

### VIII. Leverage Available Skills & Tools

- Available Claude Code skills (e.g., `/speckit.*`, `frontend-design`, `debugging-strategies`, `context7`) MUST be used when they match the task at hand.
- Before implementing a feature, the appropriate skill MUST be invoked to ensure best practices are followed.
- Documentation lookup via `context7` skill MUST be used when working with libraries or frameworks to ensure correct API usage.
- The `frontend-design` skill MUST be used for all UI component creation to ensure high design quality.
- The `debugging-strategies` skill MUST be used for systematic debugging rather than ad-hoc trial and error.
- The full speckit workflow (`/speckit.specify` → `/speckit.plan` → `/speckit.tasks` → `/speckit.implement`) MUST be followed for feature development.

## Development Workflow Standards

- **Branching**: Each feature MUST be developed on a dedicated branch named per the convention `###-feature-name`.
- **Spec-Driven Development**: All features MUST begin with a specification (`/speckit.specify`) before any code is written.
- **Planning Before Coding**: Implementation plans (`/speckit.plan`) MUST be created and reviewed before task generation.
- **Task Execution Order**: Tasks MUST be executed in dependency order as defined in `tasks.md`. No skipping ahead.
- **Incremental Delivery**: Each user story MUST be independently deployable and testable. MVP-first approach is mandatory.
- **Code Review**: All code MUST be reviewed against this constitution before merge. Constitution violations block merge.

## Quality Gates & Review Process

- **Gate 1 — Pre-Commit**: Code MUST pass linting, formatting, and type checks.
- **Gate 2 — Pre-Push**: All existing tests MUST pass. No regressions allowed.
- **Gate 3 — PR Review**: Code MUST comply with all 8 constitution principles. Reviewers MUST verify:
  - Tests exist and follow TDD (Principle II)
  - No duplicated logic — reusable components used (Principle VI)
  - Business logic is in the service layer, not in UI (Principle VII)
  - Performance targets are not violated (Principle IV)
  - UX consistency is maintained (Principle III)
- **Gate 4 — Post-Merge**: The main branch MUST always be in a deployable state. Broken builds block all other work.
- **Compliance Reviews**: Constitution compliance MUST be verified at each implementation checkpoint defined in `tasks.md`.

## Governance

- This constitution supersedes all other development practices for the todolist-by-claude project.
- Amendments require: (1) written proposal, (2) impact analysis on existing code, (3) migration plan if breaking changes.
- Version follows semantic versioning: MAJOR for principle removal/redefinition, MINOR for new principles/sections, PATCH for clarifications.
- All pull requests and code reviews MUST verify compliance with this constitution.
- Complexity beyond what principles allow MUST be justified in the Complexity Tracking section of the implementation plan.
- Use `.specify/memory/constitution.md` as the single source of truth for project governance.

**Version**: 1.0.0 | **Ratified**: 2026-02-13 | **Last Amended**: 2026-02-13
