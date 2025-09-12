# Project Architecture Overview

This document explains the structure and design concepts in this Vite + React + TypeScript application.

## Directory Structure
```
./src/
  components/          # UI components (React)
  hooks/               # Custom React hooks
  pages/               # (If used) Route-level containers
  utils/               # Pure utilities and helpers
  App.tsx              # Root component
  main.tsx             # Application bootstrap
```

## Main Technologies
- **Frontend:** React 18+, Vite, TypeScript
- **Styling:** (Customize to your stack e.g., CSS Modules, Tailwind CSS, styled-components)
- **Testing:** Vitest, React Testing Library

## Data Flow
- State handled in React (with hooks or context)
- Props for component communication; use context for global state if necessary

## Build and Tooling
- Vite for dev/build
- ESLint + Prettier for code quality

## Common Patterns
- Separation of UI, state, and side effects
- Prefer functional components and hooks
- Encourage code reuse via composable hooks/utilities

---

Update this doc as the architecture evolves!
