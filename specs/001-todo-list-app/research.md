# Research: Todo List Application

**Branch**: `001-todo-list-app` | **Date**: 2026-02-13

## Technology Decisions

### 1. Frontend Framework: React 19 + TypeScript (strict)

- **Decision**: React 19 with TypeScript strict mode
- **Rationale**: Largest ecosystem, best TypeScript support, React 19 compiler reduces unnecessary re-renders. Mature accessibility tooling (for WCAG 2.1 AA). Aligns with constitution Principle I (type safety) and Principle III (UX consistency via established component patterns).
- **Alternatives considered**:
  - Vue 3.5 — 40% smaller bundles, excellent TS support, but smaller ecosystem for accessibility tooling
  - Svelte 5 — Best raw performance (1.6KB vs 42KB), but less mature testing/accessibility ecosystem

### 2. Build Tool: Vite 6.x

- **Decision**: Vite 6.x
- **Rationale**: React team's recommended build tool (CRA deprecated). 60ms HMR for fast TDD feedback loops. No SSR/backend needed, so Next.js is unnecessary overhead.
- **Alternatives considered**:
  - Next.js 15 — Overkill for client-only app, adds SSR complexity
  - Create React App — Deprecated and unmaintained since 2023

### 3. State Management: Zustand 4.x

- **Decision**: Zustand 4.x
- **Rationale**: Lightweight (~1KB), selective re-renders (only subscribed components update), minimal boilerplate. Handles 500 tasks efficiently through sliced subscriptions. Aligns with constitution Principle VII (centralized state).
- **Alternatives considered**:
  - React Context — Causes full re-render tree on any state change; unacceptable with 500 tasks
  - Redux Toolkit — Enterprise-grade but excessive boilerplate for this scope

### 4. Styling: Tailwind CSS 4.x

- **Decision**: Tailwind CSS 4.x
- **Rationale**: Utility-first approach enables rapid UI development with consistent design tokens. Purges unused CSS for minimal bundle. Aligns with constitution Principle III (unified design system) and Principle VI (reusable patterns via @apply).
- **Alternatives considered**:
  - CSS Modules — Good scoping but slower to iterate, no built-in design system
  - Styled Components — Runtime CSS-in-JS adds overhead; conflicts with Principle IV (performance)

### 5. Testing: Vitest 2.x + React Testing Library 16.x

- **Decision**: Vitest + React Testing Library
- **Rationale**: Vitest is 10-20x faster than Jest in watch mode with native TypeScript support. React Testing Library tests user behavior (not implementation), aligning with WCAG testing and constitution Principle II (TDD). Enzyme is deprecated.
- **Alternatives considered**:
  - Jest — Slower, requires ts-jest configuration
  - Enzyme — Deprecated, no React 18+ support

### 6. UUID Generation: Native `crypto.randomUUID()`

- **Decision**: Browser-native API
- **Rationale**: RFC4122 v4 UUIDs, zero dependencies, supported in all target browsers. No external library needed.
- **Alternatives considered**:
  - `uuid` npm package — Adds 8KB for functionality already in browsers

### 7. Date Handling: Native Date + Intl.DateTimeFormat

- **Decision**: Native browser APIs
- **Rationale**: Todo app only needs date comparison (overdue check) and display formatting. Native Intl API handles localized formatting. Saves 2-7KB bundle size.
- **Alternatives considered**:
  - Day.js — 2KB, only needed if complex date arithmetic arises
  - date-fns — Tree-shakeable but unnecessary for simple comparisons

## Final Stack Summary

| Layer | Technology | Version | Bundle Impact |
|-------|-----------|---------|---------------|
| Framework | React + TypeScript | 19.x | ~42KB |
| Build | Vite | 6.x | 0 (dev only) |
| State | Zustand | 4.x | ~1KB |
| Styling | Tailwind CSS | 4.x | ~10KB (purged) |
| Testing | Vitest + RTL | 2.x + 16.x | 0 (dev only) |
| UUID | crypto.randomUUID() | Native | 0 |
| Dates | Date + Intl | Native | 0 |

**Estimated total production bundle**: ~53KB (well under 2-second load budget)
