# Quickstart: Todo List Application

**Branch**: `001-todo-list-app` | **Date**: 2026-02-13

## Prerequisites

- Node.js 20+ (LTS)
- npm 10+ (included with Node.js)

## Setup

```bash
# Clone and switch to feature branch
git clone https://github.com/AKNov30/todolist-by-claude.git
cd todolist-by-claude
git checkout 001-todo-list-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The app opens at `http://localhost:5173`.

## Project Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run test` | Run Vitest in watch mode |
| `npm run test:run` | Run all tests once (CI mode) |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript type checking |
| `npm run format` | Run Prettier formatting |

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 + TypeScript (strict) | UI framework with type safety |
| Vite 6.x | Build tool and dev server |
| Zustand 4.x | Centralized state management |
| Tailwind CSS 4.x | Utility-first styling |
| Vitest 2.x | Test runner (TDD) |
| React Testing Library 16.x | Component testing |

## Project Structure

```text
src/
├── components/
│   ├── shared/          # Reusable UI: Button, Badge, Modal, Input
│   ├── Header/          # App title + search bar
│   ├── TaskInput/       # New task creation form
│   ├── TaskItem/        # Single task display + actions
│   ├── TaskList/        # Scrollable task list container
│   ├── FilterBar/       # Status + priority filter tabs
│   └── Footer/          # Task count summary
├── services/
│   ├── taskService.ts   # Task CRUD business logic
│   ├── filterService.ts # Filter, sort, search logic
│   ├── storageService.ts# localStorage abstraction
│   └── validationService.ts # Input validation
├── store/
│   └── taskStore.ts     # Zustand store (single source of truth)
├── types/
│   └── task.ts          # TypeScript types/interfaces
├── utils/
│   ├── dateUtils.ts     # Date comparison and formatting
│   └── constants.ts     # Priority colors, app config
├── App.tsx              # Root component
├── main.tsx             # Entry point
└── index.css            # Tailwind directives + global styles

tests/
├── unit/                # Service and utility tests
├── integration/         # Component interaction tests
└── setup.ts             # Test setup (jsdom, cleanup)
```

## Verification Steps

After setup, verify the app works:

1. `npm run type-check` — Zero type errors
2. `npm run lint` — Zero lint warnings
3. `npm run test:run` — All tests pass
4. `npm run build` — Clean production build
5. Open `http://localhost:5173` — App loads in under 2 seconds
6. Add a task, refresh browser — Task persists
