# TASK_QUEUE — React Fundamentals To-Do Application

A responsive, single-page To-Do application built with React, Vite, and modular CSS featuring priority tagging, inline editing, filtering, and persistent `localStorage` state for the Week 3 React Fundamentals coursework task.

## Setup & Run Instructions

```bash
npm install
npm run dev
```

To create a production bundle:

```bash
npm run build
```

## Submission Note

### Component, Props, and State Architecture
- **Single Source of Truth (`src/App.jsx`):** `App` owns the `tasks` array and `filter` state, hydrates initial tasks from `localStorage` via lazy `useState` initialization, and persists updates through a `useEffect` hook. State mutation handlers (`handleAddTask`, `handleToggleTask`, `handleEditTask`, `handleDeleteTask`, `handleClearCompleted`) and derived counts are passed down as explicit props.
- **Presentational & Local-State Components (`src/components/`):**
  - `Header.jsx` renders the title, completion progress bar, and live summary counters from props.
  - `TodoForm.jsx` encapsulates controlled input (`text`), priority selection (`low`, `medium`, `high`), and validation feedback (`error`) locally before invoking `onAddTask`.
  - `FilterBar.jsx` displays `All`, `Active`, and `Completed` tabs with task counts alongside a conditional `Clear Completed` button.
  - `TodoList.jsx` renders either a filter-aware empty state or the mapped list of `TodoItem` components keyed by `task.id`.
  - `TodoItem.jsx` isolates inline-editing state (`isEditing`, `editText`, `editError`) so typing or cancelling edits (`Enter` to save, `Escape` to cancel) does not trigger unnecessary state churn in parent components.

### Key Takeaways: Vanilla JS to React
1. **Declarative UI over Manual DOM Manipulation:** Instead of imperatively creating nodes, attaching listeners, and syncing counters across the DOM after every action, the UI is a pure function of `tasks` and `filter` state.
2. **Unidirectional Data Flow:** Lifting shared state (`tasks`, `filter`) to `App` and passing callbacks down prevents out-of-sync views between the task list, filter tabs, and header counters.
3. **Scoped Local State:** Keeping transient UI state (form draft input, validation errors, inline edit buffers) inside leaf components keeps the core data model clean and simplifies persistence.
4. **Effect-Driven Persistence:** Synchronizing `localStorage` inside `useEffect` ensures storage always reflects committed React state without scattering `localStorage.setItem` calls across individual event handlers.
