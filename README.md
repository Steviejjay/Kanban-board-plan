# Kanban Board

A drag-free, click-based Kanban board built with React and Tailwind CSS, focused on clean state management and predictable data flow over visual polish.

**Live demo:** _add your Vercel link here once deployed_

## Overview

This project was built as a structured learning exercise in React state management — specifically, managing a shared list of items that move between grouped categories. Rather than starting with UI, the architecture (data shape, state ownership, and component tree) was planned in full before any code was written.

## Features

- Add a new plan/task to any column
- Edit a plan's title in place (inline edit mode with save/cancel)
- Delete a plan
- Move a plan between columns via a controlled dropdown
- All state changes are handled immutably (no direct mutation)

## Tech Stack

- React (functional components, hooks)
- Vite
- Tailwind CSS
- react-router-dom
- react-icons

## Architecture

Data is modeled as two flat arrays rather than nested objects, which made moving plans between columns significantly simpler:

```js
columns: [{ id, name }]
plans: [{ id, columnId, title }]
```

Each plan references its column via `columnId`, and columns are filtered against that ID — not the column name — keeping the relationship stable even if a column is renamed.

**Component tree:**
```
App (owns columns, plans state)
└── Columns
    └── Column (filters plans by columnId)
        ├── AddPlan
        ├── PlansList
        └── PlanDetail (edit / delete / move)
```

State lives in a single source of truth (`App`), and is passed down through props — a deliberate choice to reinforce one-directional data flow before introducing more advanced state tools like Context or a state library.

## What This Project Was Built to Practice

- Lifting state up and prop-drilling a handler function through multiple component layers
- Controlled form elements (`<select>`, inline `<input>`) following the same value + onChange pattern
- Immutable state updates using `.map()` and the spread operator
- Distinguishing local component state from shared/lifted state
- Git fundamentals: init, commit, remote, push

## Known Limitations

This project prioritized logic and state architecture over UI polish and is not yet optimized for mobile/responsive layouts. That's a deliberate scope decision, not an oversight — styling refinement is a planned follow-up.

## Getting Started

```bash
git clone https://github.com/Steviejjay/Kanban-board-plan.git
cd Kanban-board-plan
npm install
npm run dev
```

## Author

Built by [@Steviejjay](https://github.com/Steviejjay) as part of a public, project-based React learning journey.
